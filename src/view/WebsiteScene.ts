import { Color, Fog, Scene } from "three";

export class WebsiteScene  extends Scene {

    constructor() {
        super();    

        this.background = new Color(0x001234);
    }
}