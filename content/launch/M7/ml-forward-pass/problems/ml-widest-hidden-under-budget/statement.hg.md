Sabse badi hidden width `h` nikaalo jiski network `budget` parameters (weights aur biases) mein fit ho.

Network mein `d` inputs, `h` units wali `depth` hidden layers, aur `c` units ki output layer. `p` inputs aur `q` units wali layer mein $p \cdot q$ weights. `bias` 1 ho to har layer, output bhi, mein har unit ka ek aur number; 0 ho to kisi mein nahi.

**`widest_hidden(d, c, depth, bias, budget)` likho.** **Do poore numbers return karo:** sabse badi fit hone wali `h`, aur budget ki bachi jagahein. `h = 1` bhi fit na ho to `0` aur poora `budget` return karo.

Saare jawab exact poore numbers hain, aur budget $10^{18}$ tak ho sakta hai.
