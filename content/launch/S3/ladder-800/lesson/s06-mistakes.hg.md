**Galat-fehmi: "samples pass ho gaye, to sahi hai."** Neeche ka har jaal chhote samples pass karta hai aur kisi hidden test par fail hota hai.

1. **`int` overflow.** Fix: sums, products aur jodon ki ginti ke liye `long long` / `long`.
2. **Tests ke beech reset nahi.** Fix: variables `solve()` ke andar declare karo.
3. **Dheema I/O.** Fix: C++ me `'\n'` aur fast I/O; Java me `FastReader` aur `StringBuilder`.
4. **Off by one.** Fix: n = 1 aur n = 2 haath se chalao.
5. **Edge cases chhoote.** Fix: n = 1, saari values baraabar aur khaali jawab jaancho.
6. **Negative `%`.** Dono languages me `-7 % 3` ka result −1 hai. Fix: `((a % m) + m) % m`.
7. **Poora test padhne se pehle return.** Agla test galat jagah se padhta hai. Fix: poora test padho, phir faisla karo.
8. **Comparator ya tie ka niyam.** Fix: tie ka niyam dobara padho; `a - b` nahi, `Integer.compare` likho.
9. **Bahut bada number `int` me.** Fix: lagbhag 9.2·10^18 tak 64 bits, usse aage string.
10. **Galat output format.** "YES" ki jagah "Yes". Fix: shabd sample output se copy karo.
