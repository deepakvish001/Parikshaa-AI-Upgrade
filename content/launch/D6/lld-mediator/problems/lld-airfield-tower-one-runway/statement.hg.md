**`Plane` aur `ControlTower` classes likho**: runway ek hai, aur planes zaroorat ke kram mein wait karte hain, aane ke kram mein nahi.

Do interfaces diye hue hain. `Aircraft` ke paas `name()`, `need()` (bada number zyada zaroori) aur `onCleared()` hai, jise tower runway dete waqt call karta hai. `Tower` ke paas `request`, `release` aur `cancel` hain.

`ControlTower()` ek `Tower` hai:

- `request(aircraft)`: ye naam wait kar raha ho ya runway par ho to `"again"`. Runway khaali ho to aircraft ko mil jaata hai: `"cleared"`. Warna wo wait karta hai: `"wait"`.
- `release(name)`: runway is naam ke paas na ho to `false`. Warna runway us waiting aircraft ko jaata hai jiska `need()` **isi pal** sabse bada hai; barabar ho to use jisne pehle maanga. `true` return karta hai.
- `cancel(name)`: waiting aircraft ko list se hataata hai; wo wait nahi kar raha tha to `false`.
- `onRunway()`: naam, ya `""`.
- `waiting()`: naam us kram mein jisme unhe abhi runway milta.

Aircraft **`onCleared()` ke andar se hi** tower ko call kar sakta hai, jaise turant release karne ke liye. Isliye call karne se pehle tower ki haalat poori sahi ho.

`Plane(name, fuel, tower)` ek `Aircraft` hai. Uska need `100 - fuel` hai, par kam se kam `0`.

- `burn(minutes)` utna fuel kam karta hai, `0` se neeche nahi.
- `land()` apne tower se maangta hai aur jawab return karta hai. `leave()` runway release karta hai, `divert()` cancel karta hai; dono wahi return karte hain jo tower kehta hai.
- `state()`: shuru mein aur safal `divert` ke baad `flying`, `wait` jawab ke baad `waiting`, `onCleared()` se `runway`, safal `leave` ke baad `parked`. Parked plane phir maang sakta hai.

Program ka apna ek `Aircraft` hai, `Drone`. Python mein: `on_cleared`, `on_runway`.
