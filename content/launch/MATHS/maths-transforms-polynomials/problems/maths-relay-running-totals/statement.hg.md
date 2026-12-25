Blue House ko ek bahut lambe sports season ke har din points milte hain. Din `x` ke points `f(x)` hain, jahan `f` degree max `k` ka polynomial hai: `f(x) = a0 + a1·x + ... + ak·x^k`, coefficients pata nahi. Saari values prime 998244353 ke modulo me li jaati hain. Tumhe `f(1), f(2), ..., f(k+1)` diye gaye hain.

Scoreboard din `l` se pehle **zero** kiya jaata hai. Din `l` se din `r` tak har shaam usme din ke points judte hain, aur phir house captain **board ka number likh leta hai**. `(l, r)` ka stretch score uske likhe saare numbers ka sum hai, to din `l` har number me aata hai.

**`q` sawaalon ke jawab do: har pair `l, r` ke liye stretch score modulo 998244353 batao.**

Function `seasonScores(k, points, queries)` likho (Python aur C me: `season_scores`) jo har query ka ek score lautaye.
