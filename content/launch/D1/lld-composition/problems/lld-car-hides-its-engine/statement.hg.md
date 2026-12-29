**`PetrolEngine`, `Gearbox` aur `Car` classes likho**, taaki driver sirf gaadi se baat kare.

`Engine` interface diya hua hai: `start()`, `stop()`, `isRunning()`, aur `pull(km, gear)`, jo kaam karta hai aur laga hua fuel return karta hai.

- `PetrolEngine(perKm)` shuru mein band hai. `pull` `km` × `perKm` return karta hai, aur gear `1` mein uska double.
- `Gearbox(top)` gear `0` se shuru hota hai. `gear()` gear return karta hai. `up()` ek gear upar jaata hai, gear `top` mein false. `down()` ek gear neeche jaata hai, gear `0` mein false. `neutral()` seedha gear `0` par jaata hai.

`Car(engine, top)` ko engine milta hai aur gearbox wo khud banati hai:

- `start()`: engine chalu karta hai agar wo band hai aur gear `0` hai.
- `stop()`: agar engine chal raha hai, to use band karta hai aur gear `0` karta hai.
- `shiftUp()`: ek gear upar, sirf jab engine chal raha ho. `shiftDown()`: ek gear neeche, band engine ke saath bhi.
- `drive(km)`: agar engine chal raha hai aur gear `0` nahi hai, to engine kheenchta hai aur uska fuel return hota hai. Warna `0` return hota hai.
- `changeEngine(engine)`: doosra engine lagata hai, sirf jab purana chal nahi raha. Gear wahi rehta hai.
- `isRunning()`, `gear()`, aur `fuelUsed()`: is gaadi ki saari drives ka fuel, uske saare engines ke saath.

`start`, `stop`, dono shift aur `changeEngine` kaam hone par true return karte hain. Mana hone par false return karte hain aur kuch nahi badalta. **Mana kiya call, ya in wajahon se `0` return karne wali drive, engine ke `start`, `stop` ya `pull` ko call na kare.** Program in calls ko ginta hai.

Program ke paas apna ek engine bhi hai jo kheenchte hue **khud band ho jaata hai**. Gear tab jaisa hai waisa rehta hai.

Python mein methods ke naam `is_running`, `shift_up`, `shift_down`, `change_engine` aur `fuel_used` hain.
