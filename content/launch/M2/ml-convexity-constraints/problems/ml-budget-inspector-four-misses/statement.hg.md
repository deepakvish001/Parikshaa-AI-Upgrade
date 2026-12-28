Ek sheher apna budget `x` banata hai, `d` numbers ki ek row. Jo cost chhoti karni hai wo hai

$$\frac{1}{2} x^\top Q x + q^\top x$$

`m` limits hain, $A x \le b$, aur `p` exact rules hain, $E x = f$. Cost ek katori jaisi hai, wo kahin neeche ki taraf nahi mudti. `Q` ka symmetric hona zaroori nahi.

Ek solver `K` proposals deta hai. Ek proposal mein row `x`, har limit ki price (`u`, `m` numbers) aur har exact rule ki price (`v`, `p` numbers) hoti hai. Inspector har proposal ke chaar miss naapta hai:

- **rules**: koi bhi limit ya exact rule zyada se zyada kitna toota hai, kuch na toota ho to 0. Exact rule dono taraf se toot sakta hai.
- **sign**: limit ki price negative nahi honi chahiye. Miss sabse negative price ka size hai, aisi koi na ho to 0. Exact rule ki price ka sign kuch bhi ho sakta hai.
- **slack**: jo limit poori use nahi hui, uski price 0 honi chahiye. Miss sab limits mein price guna $(Ax - b)$ ka sabse bada size hai.
- **slope**: `x` ke hisaab se $\frac{1}{2} x^\top Q x + q^\top x + u^\top (Ax - b) + v^\top (Ex - f)$ ke slope ki entries ka sabse bada size.

Agar chaaron 0 hain, to `x` ek sabse achha budget hai. Miss tab **fail** hota hai jab wo `0.0000001` se upar ho.

Starter mein ek poora inspector hai, par uske jawab galat hain. Sheher ne ye dekha:

- jab koi exact rule nahi ya koi limit nahi, to wo error dekar ruk jaata hai;
- bilkul sahi proposal ko bhi wo kabhi `best` nahi kehta;
- jo budget exact rule par kam kharch karta hai wo pehli jaanch paar kar leta hai, aur jisme har limit ke neeche jagah bachi hai use negative miss milta hai;
- ek proposal isliye wapas hota hai ki exact rule ki price negative hai;
- do limits ke slack miss 2 aur 3 hon to wo 5 batata hai;
- jab `Q` symmetric nahi hota, to bina limits ke bhi slope miss galat aata hai.

**`inspect(Q, q, A, b, E, f, X, U, V)` ko theek karo.** Shapes hain `(d, d)`, `(d,)`, `(m, d)`, `(m,)`, `(p, d)`, `(p,)`, `(K, d)`, `(K, m)` aur `(K, p)`; `m` ya `p` 0 ho sakta hai. `misses` return karo, shape `(K, 4)` ka float array upar wale kram mein, aur `first`, shape `(K,)` ka integer array: pehle fail hone wale miss ki jagah (0 se 3), ya 4 agar koi fail na ho. Inputs ko mat badalna.
