Selectors `n` trial scores ek ek karke aate dekhte hain. Penalty ki wajah se score negative bhi ho sakta hai. Trials ki unki rating hai **ab tak ke `k` sabse bade scores ka total**. Jab tak `k` se kam scores aaye hain, sab gine jaate hain.

**Class `BestTotal` likho.** `new BestTotal(k)` bina kisi score ke shuru hota hai. `long add(int score)` agla score leta hai aur abhi ki rating return karta hai.

Barabar scores alag alag scores hain: har ek gina ja sakta hai.
