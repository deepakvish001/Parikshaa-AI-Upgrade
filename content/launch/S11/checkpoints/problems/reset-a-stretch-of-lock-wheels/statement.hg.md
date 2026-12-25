Jail ke strong room me `n` lock wheels ki ek row hai. Wheel `i` par `0` se `k − 1` tak ka number `a_i` dikhta hai.

Ek **turn** me padosi wheels ka koi bhi block chuno aur sabko ek notch ghumao, ya aage (`x → x + 1`) ya peeche (`x → x − 1`), modulo `k`. Yaani `k − 1` ke baad `0` aata hai.

Tumhe `q` alag alag sawaal `l r` milte hain: sirf wheels `l` se `r` tak `0` dikhane chahiye, aur turn sirf `l..r` ke andar ke wheels le sakta hai. **Har sawaal ke liye sabse kam turns batao.** Sawaalon ke beech wheels nahi badalte.

Function `fewestTurns(k, a, queries)` likho (Python aur C me: `fewest_turns`) jo har sawaal ka ek jawab lautaye.
