`n` cash packets hain, packet `i` me `a_i` rupaye. Theek `k` ka bill **poore packets** se chukao.

Pehle packet 1 ka faisla karo, phir packet 2, phir packet 3, aur aage. Yaani koi tareeka packet 1 use karta ho to use lo; un me se packet 2 lo agar koi tareeka ab bhi le sakta hai. Har ek ko **pehle dene ki koshish karo**, aur tabhi chhodo jab use dekar bill poora karne ka koi tareeka na ho. **Pehle** chalne wale tareeke par ruk jao.

**`t` bills me se har ek ke liye us tareeke ke 1-based indices badhte order me print karo, ya koi set `k` na banaye to `-1`.**

Recursive function `findFirst(a, i, sum, k, cur)` likho (Python aur C me: `find_first`) jo `true` ya `false` lautaaye:

- `i = n` par `sum == k` ka jawab lautaao;
- warna `cur` me `i + 1` daalo aur "packet `i` do" try karo. `true` aaye to `true` lautaao aur `cur` rehne do;
- warna `i + 1` hatao aur "packet `i` rakho" ka jawab lautaao.

Pehli call `true` de to jawab `cur` me hai.
