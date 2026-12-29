Har sawaal `l r` ke liye wheels `l` se `r` ko `0` dikhane ke sabse kam turns batao.

- Row me `n` wheels hain. Wheel `i` par `0` se `k − 1` tak ka number `a_i` hai.
- Ek **turn** padosi wheels ka koi block chunta hai aur sabko ek notch ghumata hai, aage (`x → x + 1`) ya peeche (`x → x − 1`), modulo `k`. Yaani `k − 1` ke baad `0`.
- Turn sirf `l..r` ke andar ke wheels le sakta hai.

`q` sawaal alag hain, aur unke beech wheels nahi badalte.

Function `fewestTurns(k, a, queries)` likho (Python aur C me: `fewest_turns`). **Har sawaal ka ek jawab return karo.**
