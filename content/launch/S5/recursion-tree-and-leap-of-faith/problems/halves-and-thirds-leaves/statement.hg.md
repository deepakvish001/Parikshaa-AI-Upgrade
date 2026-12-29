Kam se kam `2` students ka group `floor(n / 2)` aur `floor(n / 3)` ke do groups me **toot** jaata hai (`floor` neeche round karta hai), yaani `7`, `3` aur `2` me. `0` ya `1` wala group nahi toot sakta: wo **leaf** hai.

Har group ko uske do hisson se jodo to tree banta hai. **Har shuru size `n` ke liye leaves ki ginti print karo.** `n` `1` ho to shuru wala group hi akela leaf hai.

Recursive function `countLeaves(n)` likho (Python aur C me: `count_leaves`). Chhoti calls par bharosa karo: dono hisson ke liye `countLeaves` chalta hai to poore ka jawab kaise banega?
