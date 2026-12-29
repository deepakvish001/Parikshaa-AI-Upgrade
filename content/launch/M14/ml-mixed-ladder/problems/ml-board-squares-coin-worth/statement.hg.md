Snakes, ladders aur coins wale dice board game mein har khaane se expected discounted coins nikaalo.

**`square_worth(to, coins, bold, small, big, keep)` likho.** Khaane `0` se `n - 1`; game aakhri par khatam. `to`, `coins` 1-D integer arrays, `bold` 1-D float array, sab length `n`. Khaane `s` par wo chance `bold[s]` se bada dice (1 se `big`) leti hai, warna chhota (1 se `small`); saari sides barabar.

`s` se roll `k` ka ek turn:

- `s + k` aakhri khaane se aage ho to `s` par hi, kuch nahi milta.
- Warna `s + k` par utarti hai aur turant `to[s + k]` par jaati hai (ladder ya snake; saade khaane khud ko point karte hain), sirf ek baar.
- Phir `coins[q]` milta hai, `q` aakhri khaana (negative bhi).

$$\text{worth}(s) = \mathbb{E}\left[ c_1 + \text{keep} \cdot c_2 + \text{keep}^2 \cdot c_3 + \dots \right]$$

$c_1, c_2, \dots$ `s` se shuru hone par turns ke coins hain; $\mathbb{E}$ saare rolls aur choices par average. Game hamesha chal sakta hai.

**`n` worths return karo.** Ladder ya snake wale khaane se shuru karna allowed hai (pehle roll se pehle nahi le jaaya jaata). Aakhri khaane ki keemat 0. Inputs ko mat badalna.
