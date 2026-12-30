**Ek class `Player` likho jo lesson ke har piece ki quality chune, taaki video kam hi ruke aur quality kam hi badle.**

Lesson `length` ms ke video pieces me kata hai, jo ek ke baad ek fetch hote hain. Qualities ke number 0 se shuru hote hain, aur 0 sabse low hai. Program ek `Player(rates, length, low, high, calm)` banata hai; `rates[i]` quality `i` me ek second ke video ka size hai, kbits me. Phir wo do methods baari baari call karta hai. Saare samay ms me hain.

- `pick(now, top)`: player ab agla piece fetch karega. Uski quality lautao. Is piece ki sirf 0 se `top` tak ki qualities taiyaar hain.
- `got(now, kbits)`: ye piece ab poora aa gaya; `kbits` uska size hai.

Player do numbers dekhkar chalta hai:

- **Reserve** wo video hai, ms me, jo aa chuka hai par abhi chala nahi. Wo 0 se shuru hota hai aur piece aane par `length` badhta hai. Reserve 0 se upar ho to video chalta hai: har ms reserve 1 ghatta hai, par 0 se neeche nahi.
- **Speed** aakhri 3 aaye hue pieces dekhti hai, ya kam hon to saare. Wo unke kul kbits × 1000 / unke kul ms hai, neeche round karke. Piece ke ms uske `pick` se uske `got` tak hote hain.

`pick` ke liye `last` wo quality hai jo pichhle `pick` ne lautayi. Jo niyam pehle lage, wahi faisla karta hai:

1. Abhi koi piece nahi aaya, ya reserve `low` se kam hai: 0 lautao.
2. `goal` 0 se `top` tak ki sabse achhi quality hai jisme `rates[goal] * 5 <= speed * 4` ho, aur aisi koi na ho to 0. `goal` aur `last` barabar hon to `last` lautao.
3. `goal` `last` se upar hai: is pick ko gino. Agar lagataar gine gaye picks ab `calm` ho gaye, to `last + 1` lautao aur ginti phir 0 se shuru karo. Warna `last` lautao.
4. `goal` `last` se neeche hai: `last` lautao agar reserve kam se kam `high` hai aur `last` `top` se upar nahi. Warna `goal` lautao.

Niyam 1, 2 ya 4 se tay hua pick ginti ko 0 kar deta hai.

**Java, C++ aur JavaScript me.**

- Java aur C++: `now` aur `kbits` `long` (`long long`) hain, kyunki time `int` ki range se aage ja sakta hai. `rates` ek `int[]` (`vector<int>`) hai.
- JavaScript: `rates` ek array hai. Neeche round karne ke liye `Math.floor` hai.
