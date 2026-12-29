Class 2 arrays me di hai. Bachchon ko random order me rakho aise ki har bachche ke marks uske saath rahein.

- `names` ki shape `(n,)` hai: har bachche ka ek naam.
- `marks` ki shape `(n, d)` hai: har bachche ki row, `d` subjects ke column.

`marks` ki row `i` `names[i]` ki hai.

**Permutation** matlab row numbers `0` se `n − 1` random order me, har ek theek ek baar. Ise **seed** se banao, jo ek poora number hai aur random result fix karta hai; ye call theek ek baar chalao:

`order = np.random.default_rng(seed).permutation(n)`

Phir **nayi row `i` purani row `order[i]` hai**. `order = [2, 0, 1]` ho to pehle purani row 2, phir row 0, phir row 1.

**`shuffle_together(names, marks, seed)` likho.**

**Names aur marks naye order me do arrays ke roop me return karo.** Inputs ko mat badalna. Aas paas ka program cases padhta hai aur nayi list print karta hai.
