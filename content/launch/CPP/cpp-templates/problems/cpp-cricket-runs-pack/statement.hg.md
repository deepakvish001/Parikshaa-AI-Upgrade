Do function templates likho jo kitne bhi score arguments lein, kabhi koi nahi, kabhi chhe.

- `long long totalRuns(Ts... scores)`: saare scores ka sum. Har score ka apna integer type ho sakta hai (`int` ya `long long`).
- `int bigScores(Ts... scores)`: kitne scores `50` ya zyada hain.

Argument na ho to dono `0` dete hain. Scores negative ho sakte hain (corrections), aur kai bade `int` ka sum `int` mein nahi aata.

Program har row padhta hai aur row mein jitne scores, utne arguments se templates call karta hai.
