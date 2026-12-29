Saari `n` radio dishes ko **ek hi notch** par ghumao, sabse kam total energy me.

- Har base par circle me `M` notches hain, `0` se `M - 1` tak number kiye hue.
- Dish `i` abhi notch `a[i]` ki taraf hai.
- Target notch tum chunte ho; wo `M` me se koi bhi ho sakta hai.

Har dish apni direction khud chunti hai:

- **forward** (notch `j` se `j + 1`, aur `M - 1` se `0`) me har notch ka kharch `p` units energy hai;
- **backward** (`j` se `j - 1`, aur `0` se `M - 1`) me har notch ka kharch `q` units hai.

**Sabse kam total energy batao.**

Function `leastEnergy(n, M, p, q, a)` likho (Python aur C me: `least_energy`) jo ye lautaye.
