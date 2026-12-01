Hamare school fest me bade kaam ke liye ek hi niyam hai: **unhe baant do**. Har kaam ka ek **size** `n` hota hai, ek poora number.

- Size `n ≥ 1` ka kaam apne level par `n^c` units ka kaam leta hai: jiske paas kaam hai wo use plan karta hai aur check karta hai.
- Phir wo use `a` chhote kaamon me baant deta hai, har ek ka size `floor(n / b)`, aur har ek naye helper ko de deta hai.
- Size `0` ka kaam kuch nahi leta aur aage nahi bantta.

Har helper yahi niyam maanta hai. To ek kaam badh kar kaamon ka poora **tree** ban jaata hai. Jaise, `a = 2`, `b = 2`, `c = 1` aur `n = 5` me: size 5 ka kaam 5 leta hai aur size 2 ke do kaam banata hai; un me se har ek 2 leta hai aur size 1 ke do kaam banata hai; size 1 ka har kaam 1 leta hai aur size 0 ke do kaam banata hai. Total `5 + 2 · 2 + 4 · 1 = 13` hai.

Tumhe `t` sawaal milte hain. Har sawaal me chaar numbers `a`, `b`, `c`, `n` hain. **Har sawaal ke liye poore tree ka total kaam, `1000000007` ke modulo me, print karo.**

Ek recursive function `treeCost(a, b, c, n)` likho (Python aur C me: `tree_cost`) jo ye total lautaye.

Tree bahut bada ho sakta hai: `a = 8`, `b = 10` aur `n = 10^18` me sirf neeche wale level par hi `8^18` kaam hain. Har kaam tak jaana mumkin nahi. Par ek kaam ke saare bachchon ka size **ek jaisa** hai, to unka cost bhi ek jaisa hai.

`n` ko 64-bit number me rakho (C++ aur C me `long long`, Java me `long`, JavaScript me `BigInt`). Do bade numbers ko guna karne se pehle modulo lo: `n = 10^18` ke saath `n · n` 64 bits me nahi aata.
