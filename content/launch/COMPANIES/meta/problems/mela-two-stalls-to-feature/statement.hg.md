`n` food stalls ek line me hain, number `1` se `n`. Stall `i` ki rating `rating[i]` hai (negative bhi ho sakti hai) aur khane ki kism `kind[i]`. **Pair `i < j` ka sabse bada score aur use paane wala pair batao.**

- Dono stalls ki kism **alag** ho.
- `j - i ≥ g`.
- Score `rating[i] + rating[j] - c × (j - i)` hai.
- Kai pairs ka score sabse bada ho to sabse chhota `j` lo; unme sabse chhota `i`.
- Koi pair niyam nahi maanta to `NONE` print karo.

Function `bestPair(n, g, c, rating, kind)` likho (Python aur C me: `best_pair`).
