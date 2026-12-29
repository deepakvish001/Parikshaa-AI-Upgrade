Data ko centre karne wala least-squares rent model theek karo:

$$\text{rent} = b + w_1 x_1 + \ldots + w_d x_d$$

$x_1, \ldots, x_d$ kamre ke clues hain, $w_1, \ldots, w_d$ unke weights aur $b$ base rent. $b$ aur weights aise hon ki known rooms par squared misses ka jod sabse chhota ho. Program har clue ke column se uska average ghatata hai, aur rents se average rent. Jo weights milte hain wo sahi hain. Baaki nahi:

- **Akele** poochhe gaye naye kamre ko hamesha known rooms ka average rent milta hai, clues kuch bhi hon.
- **Wahi** naya kamra doosre kamron ke saath poochho to alag rent milta hai.
- Bataya gaya base rent $b$ us kamre ka rent nahi jiske saare clues 0 hon.

**`centred_fit(X, y, X_new)` theek karo.** `X` `(n, d)` shape mein known rooms, `y` `(n,)` shape mein unke rents, aur `X_new` `(m, d)` shape mein naye rooms. **Teen cheezein return karo:** `b`, `d` weights ka array, aur `m` guessed rents ka array. `b` aur weights clues ke liye **jaise diye gaye** hain, centred ke liye nahi. Inputs mat badalna.
