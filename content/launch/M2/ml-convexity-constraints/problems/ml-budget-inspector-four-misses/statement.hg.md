`inspect(Q, q, A, b, E, f, X, U, V)` ko theek karo taaki wo har proposal ke chaar KKT misses sahi naape.

Ye cost kam karni hai

$$\frac{1}{2} x^\top Q x + q^\top x$$

`m` limits $A x \le b$ aur `p` exact rules $E x = f$ ke saath. `Q` symmetric hona zaroori nahi. `K` proposals me har ek ek row `x`, har limit ka price (`u`, `m` numbers) aur har exact rule ka price (`v`, `p` numbers) hai. Chaar misses:

- **rules**: koi limit ya exact rule sabse zyada kitna toota (exact rule dono disha me), na toota ho to 0.
- **sign**: sabse negative limit price ka size, koi na ho to 0. Exact rule ke price ka koi bhi sign ho sakta hai.
- **slack**: jo limit poori use na hui uska price 0 hona chahiye; miss limits par price guna $(Ax - b)$ ka sabse bada size hai.
- **slope**: $\frac{1}{2} x^\top Q x + q^\top x + u^\top (Ax - b) + v^\top (Ex - f)$ ki `x` wali slope ki sabse badi entry ka size.

Chaaron 0 hon to `x` best hai. Miss `0.0000001` se upar ho to **fail**.

Starter ke bugs: exact rule ya limit na ho to error; perfect proposal kabhi `best` nahi; exact rule par kam kharch pass ho jaata hai, aur har limit me jagah bachi ho to negative miss; negative exact price reject; slack misses 2 aur 3 ko 5 batata hai; `Q` symmetric na ho to slope miss galat, limits ke bina bhi.

**`inspect(Q, q, A, b, E, f, X, U, V)` theek karo.** Shapes: `(d, d)`, `(d,)`, `(m, d)`, `(m,)`, `(p, d)`, `(p,)`, `(K, d)`, `(K, m)`, `(K, p)`; `m` ya `p` 0 ho sakta hai.

**`misses`, shape `(K, 4)` float array upar wale order me, aur `first`, shape `(K,)` integer array return karo:** pehle fail hone wale miss ki position (0 se 3), koi na ho to 4. Inputs ko mat badalna.
