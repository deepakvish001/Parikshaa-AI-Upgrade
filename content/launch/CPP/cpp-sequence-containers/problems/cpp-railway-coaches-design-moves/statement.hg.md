Ek railway yard mein `k` tracks hain, 1 se `k` tak. Har track par coaches ek line mein hain, aage se peeche. Tracks ke paas ek shed hai jahan coaches queue mein wait karte hain.

**Class `Yard` likho.** `Yard yard(k, maxCoach)` khaali tracks aur khaali shed se shuru hota hai; coach number kabhi `maxCoach` se bada nahi hota.
- `void arrive(int c, int t)` naye coach `c` ko track `t` ke peeche lagata hai.
- `void moveBehind(int c, int d)` coach `c` ko nikaal kar coach `d` ke theek peeche lagata hai.
- `void moveBlock(int a, int b, int t)` coach `a` se shuru aur coach `b` par khatam hone wale poore block ko, usi order mein, track `t` ke peeche le jaata hai (wahi track bhi ho sakta hai).
- `void scrap(int c)` coach `c` ko hamesha ke liye hataata hai.
- `int behind(int c)` `c` ke theek peeche wala coach deta hai, ya 0.
- `void toShed(int t)` track `t` ke aage wale coach ko shed queue ke ant mein bhejta hai.
- `void fromShed(int t)` sabse der se wait kar rahe coach ko track `t` ke aage lagata hai.
- `int front(int t)`, `int back(int t)` dono siron ke coach dete hain, ya 0.
- `vector<int> coaches(int t)` track `t` ko aage se peeche list karta hai.

Khaali track par `toShed` aur khaali shed par `fromShed` kuch nahi karte. Dhyaan do: `moveBehind`, `moveBlock` aur `scrap` ye **nahi** batate ki coach kis track par hai. Jo coach naam liya jaaye wo kisi track par khada hota hai, `c ≠ d`, aur `b` ya to `a` hi hai ya usi track par `a` ke peeche kahin.
