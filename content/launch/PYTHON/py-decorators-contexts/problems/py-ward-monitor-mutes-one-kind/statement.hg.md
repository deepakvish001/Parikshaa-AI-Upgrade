Hospital ke ward mein sensor checks chalte hain. Kuch errors sirf shor hain aur unhe chup karna hai. Baaki sab nurse tak pahunchni chahiye.

Errors ka ek parivaar hai: `LooseWire` aur `LowBattery` dono `SensorGlitch` ki kisme hain. `PatientAlarm` nahi hai.

**Class `Mute` likho, jo `with Mute(kind) as m:` ki tarah chale.**

- Agar block `kind` class ki error raise kare, ya usse inherit karne wali class ki, to error nigal li jaati hai: program `with` block ke baad aage chalta hai.
- Koi bhi doosri error bina badle aage nikalti hai.
- `m.muted` batata hai ki is object ne ab tak kitni errors nigli hain. Ek object kai blocks mein use hota hai, isliye number badhta rehta hai.
- `with` ko `as` mein wahi object dena hai.

Class ke aas paas ka program likha hua hai. Wo chaaron kinds ke liye ek ek `Mute` object rakhta hai. Har check unmein se ek chunta hai aur apni readings `with` block ke andar order mein chalata hai. Pehli reading jo `ok` nahi hai apni error raise karti hai, isliye block ka baaki hissa chhoot jaata hai.
