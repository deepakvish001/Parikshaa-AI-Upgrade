Har dot ke liye seedhi doori se sabse paas wali ink dhundo.

Inks aur photo dots same `d` channels me naape jaate hain, 0 se 255 tak poore numbers. Dot $q$ aur ink $x$ ke liye, $j$ channels par:

$$\text{dist}(q, x) = \sqrt{\sum_{j} (q_j - x_j)^2}$$

**`closest_ink(inks, dots)` likho.** `inks` ki shape `(k, d)` aur `dots` ki `(q, d)` hai, dono `uint8` type ke.

**Lambai `q` ke do 1-D arrays return karo:** har dot ki sabse paas ink ka row number (0 se) aur uski doori. Kai inks barabar paas hon to **sabse chhota** row number lo.

- Inputs ko mat badalna; warna program `the inputs were changed` print karta hai aur jawab galat hai.
- Har dot, ink aur channel par seedha Python loop bahut dheema hai.
- Saare differences ka float array, `q` by `k` by `d`, 1 GB se zyada le sakta hai; judge 512 MB deta hai.

Aas paas ka program cases padhta hai aur results print karta hai.
