Ek mela me `n` food stalls ek seedhi line me hain, number `1` se `n`. Stall `i` ki rating `rating[i]` hai (negative bhi ho sakti hai) aur wo ek kism ka khana deta hai, `kind[i]`.

Organisers poster par **do stall** `i < j` chhapna chahte hain. Niyam ye hain:

- dono stall **alag** kism ka khana dete hain,
- dono me kam se kam `g` jagah ka faasla hai, yaani `j - i ≥ g`.

Ek pair ka score `rating[i] + rating[j] - c × (j - i)` hai, kyunki har jagah chalne par visitor ke `c` points katte hain.

**Sabse bada score aur use paane wala pair batao.** Agar kai pairs ka score sabse bada hai, to sabse chhota `j` wala lo; unme sabse chhota `i`. Agar koi pair niyam nahi maanta, to `NONE` print karo.

Function `bestPair(n, g, c, rating, kind)` likho (Python aur C me: `best_pair`).
