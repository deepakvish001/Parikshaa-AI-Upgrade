**`Station` class likho**, jo trains ko platform deti hai, deri hone par unhe hataati hai aur har listener ko batati hai. Madad ke liye apni classes khud bana sakte ho.

`Listener` interface diya hua hai: `hear(train, text)`. Program ke paas apne listeners hain. Unme se kuch **sunte sunte tumhare `Station` se sawaal poochte hain**.

`Station(gap)`: time poore minutes mein hai. Train apne arrival se departure tak platform par rehti hai. Ek hi platform par ek departure aur agle arrival ke beech kam se kam `gap` minute hone chahiye; jo do trains ye todti hain unme conflict hai.

- `addPlatform(name, coaches)`: platform jis par zyada se zyada itne coaches ki train aati hai. Naam pehle se ho to false.
- `addListener(listener)`: ab se jo bhi bola jaaye wo sunta hai.
- `plan(train, coaches, arrival, departure)`: train ko judne ke kram mein pehla aisa platform milta hai jo kaafi lamba ho aur jis par conflict na ho. Platform ka naam return karta hai; koi na ho to `wait`, aur train waiting line ke ant mein lagti hai; train ka naam pehle se istemal mein ho to `known`.
- `delay(train, minutes)`: dono time aage khisakte hain. Platform par ab bhi conflict na ho to train wahi rakhti hai; warna `plan` ki tarah platform leti hai; warna waiting line ke ant mein jaati hai. Uska platform, `wait` ya `unknown` return karta hai. Waiting train ko bhi isi tarah try kiya jaata hai.
- `cancel(train)`: train ko bhula deta hai. Pata na ho to false.
- `platformOf(train)`: uska platform, `wait` ya `unknown`.
- `board(platform)`: `train:arrival-departure` ki nayi list, arrival ke kram mein; platform pata na ho to khaali.
- `conflicts(platform, arrival, departure)`: aise stay se conflict wali trains ki nayi list, arrival ke kram mein; platform pata na ho to khaali.

**Naye platform, `delay` aur `cancel` ke baad** har waiting train ko line ke kram mein ek baar `plan` ki tarah try kiya jaata hai.

Kya bola jaata hai, usi kram mein jisme wo hota hai:

- `platform p` jab train ko pehle wale se alag platform milta hai
- `waits` jab train line mein lagti hai aur pehle se usme nahi thi
- `late m` jab `m` minute ki deri ho, us se hone wali baaton se pehle
- `cancelled`

**Sab kuch call ke ant mein bola jaata hai, jab saare badlaav ho chuke hon.** Har text pehle saare listeners tak jaata hai, judne ke kram mein, phir agla text. Python ke naam: `add_platform`, `add_listener`, `platform_of`.
