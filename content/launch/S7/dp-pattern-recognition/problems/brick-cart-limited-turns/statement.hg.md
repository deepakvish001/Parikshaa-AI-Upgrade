Ek int-bhatte ka maidan `r` rows aur `c` columns ka grid hai. Square `(i, j)` par `yard[i][j]` bikhri intein hain. Raju ek gaadi upar-baayein square se neeche-daayein square tak le jaata hai, aur raaste ke har square ki saari intein utha leta hai, dono siron wale squares bhi.

Gaadi ek baar me ek square **right** ya ek square **down** jaati hai. Uska handle sakht hai. **Turn** tab hota hai jab ek chaal right ho aur agli down, ya ek down ho aur agli right. Pehli chaal turn nahi hai. Raju **zyada se zyada `k` turns** sambhaal sakta hai.

**Wo sabse zyada kitni intein jama kar sakta hai? Agar aakhri square tak pahunch hi na sake, to jawab `-1` hai.**

Function `mostBricks(yard, k)` likho (Python aur C me: `most_bricks`) jo wo lautaye.
