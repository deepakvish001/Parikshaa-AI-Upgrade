Ek radio array ki `n` dishes gol bases par khadi hain. Base par `M` notches hain, circle me `0` se `M - 1` tak number kiye hue. Dish `i` abhi notch `a[i]` ki taraf hai.

Raat ka kaam shuru hone se pehle sab dishes ko **ek hi notch** ki taraf hona chahiye. Notch aap chunte ho, aur wo `M` me se koi bhi ho sakta hai.

Har dish kisi bhi taraf ghoom sakti hai:

- **forward** (notch `j` se `j + 1`, aur `M - 1` se `0`), har notch ka kharch `p` units energy;
- **backward** (`j` se `j - 1`, aur `0` se `M - 1`), har notch ka kharch `q` units.

Har dish apni direction khud chunti hai. **Sabse kam total energy batao.**

Function `leastEnergy(n, M, p, q, a)` likho (Python aur C me: `least_energy`) jo ye lautaye.
