**C++:**

- Pehle brute likho aur pakka karo ki wo chhote inputs par sahi hai. Tabhi stress test us par bharosa kar sakta hai.
- Template me sirf wahi macros rakho jo sach me use karte ho. Macros ka poora page bugs chhupata hai aur padhna mushkil karta hai, aapke liye bhi aur interviewer ke liye bhi.
- Negative number ka `%` negative ya 0 hota hai. Even `x % 2 == 0` se jaancho; residues `((x % m) + m) % m` se theek karo.
- Fixed-seed generator ke liye `unsigned long long` par apna formula use karo. `rand()` aur `uniform_int_distribution` alag compilers par alag ho sakte hain.

**Java:**

- Java code lamba hota hai, to helper methods aur saaf naamon se samay bachao: `countBrute`, `countFast`, `nextInt`. `main` me sirf I/O rakho.
- `Main` me `static` helper methods kaafi hain; contest solution ko extra classes nahi chahiye.
- `Math.floorMod(x, m)` 0 se m - 1 tak ka residue deta hai.
- `long` arithmetic ek tay niyam se wrap hota hai, aur `>>>` zeros andar laata hai, to generator formula C++ jaise hi numbers deta hai.

**Dono:** pairs ki ginti jaldi 2^31 paar karti hai, to use 64 bits me rakho.
