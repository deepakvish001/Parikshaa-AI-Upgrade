Score updates ke saath, nikaalo ki place `p` wala player knockout contest me kitne matches jeetega.

`n` players places `1` se `n` par khade hain, `n` 2 ki power hai, aur har ek ka score hai.

Round 1 me place 1 vs place 2, place 3 vs place 4 hota hai, aur aise hi. Har match me zyada score aage jaata hai. **Score barabar ho to left side wala aage jaata hai.** Winners apna kram rakhte hain, aur rounds chalte hain jab tak ek bache.

`q` events hain, kram se:

- `1 p x`: place `p` ka score `x` ho jaata hai.
- `2 p 0`: agar contest abhi ho, to **place `p` wala kitne matches jeetega?**

Koi match score nahi badalta. Function `roundsWon(score, events)` likho (Python aur C me: `rounds_won`) jo type 2 events ke jawab lautaye.
