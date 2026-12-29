Har scoring ball **1**, **2** ya **4 runs** ki hoti hai (3 aur 6 nahi). **`t` targets `n` me se har ek ke liye shots ke wo orders gino jinka jod theek `n` ho.** Order matter karta hai: `1, 2` aur `2, 1` alag hain. `n` `0` ho to theek 1 order hai.

Jaise 4 runs `1, 1, 1, 1`, `1, 1, 2`, `1, 2, 1`, `2, 1, 1`, `2, 2` ya `4` se ban sakte hain: 6 orders.

Ise recursive function `ways(n)` ki tarah likho:

- `n` 0 se neeche ho to aakhri shot target paar kar gaya: `0` lautaao;
- `n` 0 ho to `1` lautaao;
- warna pehli ball 1, 2 ya 4 hai, aur `ways(n - 1) + ways(n - 2) + ways(n - 4)` lautaao.

Limits jaan boojh kar chhoti hain, isliye ye seedha recursion kaafi tez hai. Editorial me tum iski calls gino ge.
