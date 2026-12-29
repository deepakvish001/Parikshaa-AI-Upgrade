**`WallClock`, `AlarmClock` aur `House` classes likho.** Alarm clock ek saath clock bhi hai aur alarm bhi; house har side ko doosri ke baare mein jaane bina istemal karta hai.

Time din ka minute hai, `0` se `1439`; `1439` ke baad `0` aata hai. Do interfaces diye hue hain (JavaScript mein class ke paas bas ye methods hote hain):

- `Clock`: `now()` time return karta hai, `advance(minutes)` utne minute guzarne deta hai.
- `Alarm`: `wakeAt(minute)` alarm lagata hai, `off()` band karta hai, `takeRings()` batata hai ki pichhle `takeRings()` ke baad kitni baar baja, aur phir 0 se shuru karta hai.

Tumhari classes:

- `WallClock(start)` ek `Clock` hai. Wo `start` time se shuru hoti hai.
- `AlarmClock(start)` `Clock` **aur** `Alarm` dono hai. Shuru mein alarm band hai. Jab tak alarm laga hai, clock jab bhi us minute par pahunchti hai wo bajta hai, **har din phir se**, isliye ek lambe `advance` mein kai baar baj sakta hai. Abhi ke time par alarm lagane se abhi nahi bajta. Naya `wakeAt` purane ki jagah leta hai. `wakeAt` aur `off` un rings ko nahi bhoolte jo abhi li nahi gayi.
- `House()` ke paanch methods hain:
  - `addClock(clock)` aur `addAlarm(alarm)`. **Device sirf us kaam aata hai jiske liye add hua**; ek device dono tarah add ho sakta hai.
  - `advance(minutes)`: har added clock ko ek baar aage badhata hai.
  - `times()`: added clocks ke time, add hone ke kram mein.
  - `rings()`: saare added alarms ki rings leta hai aur jod return karta hai.

Program ke apne devices bhi hain: `SlowClock` sirf clock hai, `DoorBell` sirf alarm.

Python mein methods ke naam `wake_at`, `take_rings`, `add_clock` aur `add_alarm` hain.
