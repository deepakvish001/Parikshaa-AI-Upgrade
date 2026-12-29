**Binary tree ke neeche aamon ke sabse bade dher ki position aur usme aamon ki ginti batao.**

- Pehla fork tane ke upar, position `0` par hai. **Left** daali ek kadam **west** (negative) aur **right** daali ek kadam **east** (positive) me khatam hoti hai.
- Har fork par kuch aam hain. Saare **seedhe neeche** girte hain, to ek hi east-west position wale forks ka ek dher banta hai.
- Kai dher barabar bade hon to **tane ke sabse paas** wala lo. Aise do dher barabar paas hon to **west** wala.

`bestPile(root)` likho (Python aur C me: `best_pile`) jo position aur aam list me lautaye. Har node ka number uske aamon ki ginti hai.
