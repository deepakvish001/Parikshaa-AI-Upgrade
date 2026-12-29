`name=expression` wali lines chalao aur har name ko milne wali value print karo.

`m` lines order me hain, bina spaces, jaise `rice=40*25` ya `dal=rice-(3*25+10)`. Name dobara likha ja sakta hai: `rice=rice+dal*2` right side par purana `rice` use karta hai, phir use badalta hai.

- Expression me numbers, names, `+ - *` aur brackets `( )` hain.
- Number me 1 se 10 digits, leading zero nahi (`0` khud theek hai), aur zyada se zyada `10^9`.
- Name 1 se 10 lowercase letters. Right side ke har name ko pehle ki line se value mil chuki hai.
- `*`, `+` aur `-` se pehle; ek level left se right, to `10-4-3` `3` hai.
- Unary minus nahi hai.
- Brackets band hote hain aur hazaaron level gehre ho sakte hain: stacks use karo, recursion nahi.

Har value, beech wali bhi, `-10^18` se `10^18` ke beech hai: 64-bit integers use karo (C++ aur C me `long long`, Java me `long`, JavaScript me `BigInt`).

**Har line ke liye name ko mili value print karo.**

`runLine(line, table)` likho (Python me: `run_line(line, table)`; C me: `run_line(line)`, table global arrays me) jo ek line compute kare, store kare aur lautaye.
