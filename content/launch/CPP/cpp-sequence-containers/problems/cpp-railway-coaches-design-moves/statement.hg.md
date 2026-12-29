Class `Yard` likho: `k` tracks (1 se `k`), har ek par front se back tak coaches, aur ek shed jahan coaches queue mein wait karte hain. `Yard yard(k, maxCoach)` khaali shuru; coach number `maxCoach` se bada nahi.

- `void arrive(int c, int t)`: naya coach `c` track `t` ke peechhe.
- `void moveBehind(int c, int d)`: coach `c` nikaal kar `d` ke theek peechhe.
- `void moveBlock(int a, int b, int t)`: coach `a` se `b` tak ka lagataar block track `t` ke peechhe (same track allowed), order wahi.
- `void scrap(int c)`: coach `c` hamesha ke liye hatao.
- `int behind(int c)`: `c` ke theek peechhe wala, ya 0.
- `void toShed(int t)`: track `t` ka front coach shed queue ke ant mein.
- `void fromShed(int t)`: sabse der se wait karta coach track `t` ke aage.
- `int front(int t)`, `int back(int t)`: ant wale coaches, ya 0.
- `vector<int> coaches(int t)`: track `t` front se back.

Khaali track par `toShed` aur khaali shed par `fromShed` kuch nahi karte. `moveBehind`, `moveBlock`, `scrap` track **nahi** batate. Har bataya coach kisi track par hai, `c ≠ d`, aur `b` khud `a` ya usi track par `a` ke peechhe hai.
