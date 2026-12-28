Ek attention layer mein `H` **query heads** hain, har ek ki row mein `h` numbers. Aam layer mein har query head ki apni keys aur values hoti hain, aur har token ke liye wo sab rakhni padti hain. Kam rakhna ho to query heads **share** kar sakte hain: key-value heads sirf `G` hote hain, aur `H`, `G` ka multiple hai.

Query heads ke number `0` se `H - 1` tak hain. Pehle `H / G` heads key-value head 0 use karte hain, agle `H / G` key-value head 1, aur aise hi aage. `H = 6` aur `G = 2` ho to query heads 0, 1, 2 key-value head 0 use karte hain, aur heads 3, 4, 5 key-value head 1.

Token rows `X` hain, shape `(n, d)`. Weights hain `Wq`, shape `(d, H*h)`, aur `Wk` aur `Wv`, shape `(d, G*h)`. `X @ Wq` mein pehle `h` columns query head 0 ke hain, agle `h` query head 1 ke, aur aise hi aage; `X @ Wk` aur `X @ Wv` bhi isi tarah key-value heads mein bante hain.

Sirf **aakhri** token poochta hai. Query head `a`, apni query $q$ aur apne key-value head ki keys $k_j$ aur values $v_j$ ke saath, ye deta hai:

$$o_a = \sum_{j=0}^{n-1} w_j v_j, \qquad w_j = \frac{\exp(q \cdot k_j / \sqrt{h})}{\sum_{l=0}^{n-1} \exp(q \cdot k_l / \sqrt{h})}$$

**`last_token_heads(X, Wq, Wk, Wv, H, G)` likho.** Do cheezein return karo:

1. `out`: `(H, h)` shape ka array, jiski row `a` hi $o_a$ hai. Iske baad koi mixing matrix nahi hai.
2. `kept`: is layer ko **ek** token ke liye kitne numbers rakhne padte hain, keys aur values milakar.

Scores 1000 se bade ho sakte hain, tab bhi jawab sahi number hona chahiye. `n` 20000 tak ho sakta hai, isliye NumPy se saare tokens par ek saath kaam karao. Inputs ko mat badalna. Function ke aas paas ka program cases padhta hai aur result print karta hai.
