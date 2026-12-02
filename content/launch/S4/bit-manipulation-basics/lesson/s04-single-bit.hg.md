1 mask, `1 << i`, se tum x ke bit i ke saath 4 kaam kar sakte ho. Yahan x ek `int` hai aur 0 ≤ i ≤ 30.

| kaam | code | kyun kaam karta hai |
|---|---|---|
| bit i check karo | `(x >> i) & 1` | bit i ko jagah 0 par lao, phir sirf wahi bit rakho |
| bit i set karo (1 banao) | `x \| (1 << i)` | 1 ke saath OR bit on karta hai; 0 ke saath OR kuch nahi badalta |
| bit i clear karo (0 banao) | `x & ~(1 << i)` | mask `~(1 << i)` bit i ko chhod kar sab 1s hai |
| bit i toggle karo (flip) | `x ^ (1 << i)` | 1 ke saath XOR bit flip karta hai; 0 ke saath XOR use rakhta hai |

Check karne ka doosra tareeka `(x & (1 << i)) != 0` hai. `!= 0` par dhyaan do. Bit set ho to `x & (1 << i)` ki value 2^i hai, 1 nahi, to `== 1` likhna sirf i = 0 ke liye chalta hai.

**Haath se run.** x = 21 = `0010101` aur i = 2 lo.

- Check: `21 >> 2` 5 = `101` hai, aur `5 & 1` 1 hai, to bit 2 set hai.
- Clear: `1 << 2` 4 = `0000100` hai. `~4` bit 2 ko chhod kar sab 1s hai, aur `21 & ~4` = `0010001` = 17.
- 21 ka bit 3 toggle karo: `21 ^ 8` = `0011101` = 29. Bit 3 0 tha aur ab 1 hai.
- 17 par bit 2 phir se set karo: `17 | 4` = 21. Hum wapas shuru par hain.

**Set aur clear dohraana safe hai.** Jo bit pehle se 1 hai use set karne se kuch nahi badalta. Jo bit pehle se 0 hai use clear karne se kuch nahi badalta. 2 baar toggle karne se shuru wala wapas milta hai. To "set" aur "clear" ke aage `if` ki zaroorat nahi; sirf "toggle" current value par depend karta hai.

**1 number me rakha set.** Hal kiya udaharan 2 ek hafte ka gym timetable rakhta hai. Bit 0 Monday hai aur bit 6 Sunday, to koi bhi hafta 0 se 127 tak ka ek number hai. Har badlaav 1 operator hai: `plan |= 1 << i`, `plan &= ~(1 << i)` ya `plan ^= 1 << i`. Din print karne ke liye ye 7 bits ek ek karke check karta hai. Aakhri 2 badlaav, "clear Thu" jab Thursday pehle se off hai aur "set Mon" jab Monday pehle se on hai, plan ko 65 par chhodte hain.

Program mask ke saath ek seedha bool array bhi rakhta hai aur use dheeme tareeke se badalta hai. Har step ke baad ye check karta hai ki dono match karte hain. Kisi bhi naye bit code ke liye ye acchi aadat hai: uske saath dheema, seedha version likho, aur compare karo.

**64-bit x ke liye** mask bhi 64-bit hona chahiye: C++ me `x |= 1LL << i` aur Java me `x |= 1L << i`. `1 << i` ke saath shift pehle 32 bits me hota hai, aur i ≥ 31 ke liye bit kabhi x tak nahi pahunchta. Section 7 details dikhata hai.

**1 bit se bits ki range tak.** Yahi 3 moves kisi bhi mask ke saath chalte hain, sirf `1 << i` nahi. Neeche ke k bits set wala mask `(1 << k) - 1` hai: k = 3 ke liye ye `111` = 7 hai. To `x & 7` x ke aakhri 3 bits rakhta hai, jo x ≥ 0 ke liye `x % 8` hai, aur `x & ~7` unhe clear karta hai.
