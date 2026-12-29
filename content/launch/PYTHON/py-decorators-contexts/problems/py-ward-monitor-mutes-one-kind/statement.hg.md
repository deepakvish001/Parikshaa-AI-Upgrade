Aisa context manager likho jo ek kism ki error, uski subclasses samet, nigal le aur unhe gine.

Errors ka ek parivaar hai: `LooseWire` aur `LowBattery` dono `SensorGlitch` ki kisme hain. `PatientAlarm` nahi hai.

**Class `Mute` likho, jo `with Mute(kind) as m:` ki tarah chale.**

- Agar block `kind` class ki error raise kare, ya usse inherit karne wali class ki, to error nigal li jaati hai: program `with` block ke baad aage chalta hai.
- Koi bhi doosri error bina badle aage nikalti hai.
- `m.muted` batata hai ki is object ne ab tak kitni errors nigli hain. Ek object kai blocks me use hota hai, isliye number badhta rehta hai.
- `with` ko `as` me wahi object dena hai.

Program chaaron kinds ke liye ek ek `Mute` object rakhta hai. Har check unme se ek chunta hai aur apni readings `with` block ke andar order me chalata hai. Pehli reading jo `ok` nahi hai apni error raise karti hai, isliye block ka baaki hissa chhoot jaata hai.
