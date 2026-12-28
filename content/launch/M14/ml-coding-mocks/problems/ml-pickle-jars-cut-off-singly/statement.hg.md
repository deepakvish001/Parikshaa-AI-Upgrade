**Interviewer:** "Achaar banane wali `n` jars mein se har ek ke `d` numbers likhti hai, jaise dhoop ke din aur namak ke chammach, aur ye ki jar ka kya hua: kind 0, 1, 2 aur aage. Mera program tree ka sabse achha pehla cut dhoondhta hai. Use ek akeli jar kaat kar bada mila jula group chhodna bahut pasand hai. Aur jab main uske diye threshold par jars baant kar dono groups haath se ginta hoon, to score alag aata hai. Ise theek karo."

Ise **ye karna chahiye**. Jis group mein kind $j$ ka hissa $p_j$ hai, uska mix hai

$$G = 1 - \sum_{j} p_j^2$$

yaani ek hi kind wale group ka mix 0 hai. Cut `(c, h)` jar ko left bhejta hai jab uska column `c` zyada se zyada `h` ho, warna right. $n_L$ jars left aur $n_R$ jars right hon, to uska score hai

$$\text{score} = \frac{n_L G_L + n_R G_R}{n}$$

aur **chhota score behtar** hai. Threshold `h` do **alag** values ke theek beech mein hona chahiye, jo column `c` ko sort karne par saath saath khadi hain.

Jin scores ka farq zyada se zyada `0.000000001` ho, wo barabar maane jaate hain. Barabar walon mein sabse chhota column jeetta hai, phir sabse chhota `h`. Agar koi cut mumkin nahi, to `-1, 0.0` aur saari jars ka mix return karo.

**`best_cut(x, y, kinds)` ko theek karo.** `x` shape `(n, d)` ka float array hai, `y` mein kinds hain, 0 se `kinds - 1` tak ke poore numbers. Column (ginti 0 se), threshold aur score return karo. Inputs ko mat badalna. Ready function `mix` sahi hai.

Starter mein poora toota hua program hai. Ek se zyada galti ho sakti hai.
