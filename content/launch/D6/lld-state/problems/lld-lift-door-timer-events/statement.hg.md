**`LiftDoor(motor, timer, travel, hold)` class likho**, yaani lift ke darwaze ka controller. Wo sirf events par kaam karta hai.

Do interfaces diye hue hain, aur darwaze ko dono bahar se milte hain:

- `Motor` mein `open()`, `close()` aur `stop()` hain.
- `Timer` mein `after(seconds)` hai. Wo ek number return karta hai, har baar naya. Seconds poore hone par program darwaze ka `timeUp(number)` call karta hai. **Timer cancel nahi ho sakta**, isliye `timeUp` un timers ke liye bhi aata hai jinka darwaza ab intezaar nahi karta. Unhe ignore karna hai.

Events hain `call()` (open button), `close()` (close button), `block()` aur `clear()` (koi sensor ki beam mein aata hai, aur usse hat jaata hai), `reset()` aur `timeUp(number)`. `state()` state ka naam return karta hai. Darwaza `closed` mein shuru hota hai, beam clear hai aur motor ko koi call nahi jaati.

- `closed`: `call` opening shuru karta hai.
- `opening`: aate hi `motor.open()` aur `travel` ka timer. Uske khatam hone par `motor.stop()`; phir beam blocked ho to state `held`, warna `open`.
- `open`: aate hi `hold` ka timer. `call` purane ki jagah `hold` ka naya timer shuru karta hai. `close`, ya timer ka ant, closing shuru karta hai. `block` `held` mein le jaata hai.
- `held`: bina timer ke rukta hai. `clear` `open` mein le jaata hai.
- `closing`: aate hi `motor.close()` aur `travel` ka timer. Uske khatam hone par `motor.stop()`, aur state `closed`. `call` ya `block` phir se opening shuru karta hai.
- `alarm`: jab `block` ne closing ko teesri baar roka ho, pichhli baar `closed` ya reset hone ke baad se, to uske baad ki opening `motor.stop()` ke baad `alarm` mein khatam hoti hai, `open` ya `held` mein nahi. Wahan sirf `reset` chalta hai: ginti phir 0 hoti hai, aur beam blocked ho to state `held`, warna `open`.

Jis event ka naam state mein nahi hai, wo na state badalta hai na ginti, aur na motor ko call karta hai na timer ko. Par darwaza hamesha jaanta hai ki beam blocked hai ya nahi, state koi bhi ho. Kai darwaze ek saath chalte hain.

Python mein method ka naam `time_up` hai.
