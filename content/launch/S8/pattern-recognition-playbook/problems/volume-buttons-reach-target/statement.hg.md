**Volume level `s` se level `t` tak pahunchne ke liye sabse kam button presses batao**, ya `-1` agar pahunch nahi sakte. Levels `0` se `M` tak hain. Teen buttons hain:

- **Up** `a` jodta hai. Result `M` se upar ho to level `M` ho jaata hai.
- **Down** `b` ghatata hai. Result `0` se neeche ho to level `0` ho jaata hai.
- **Half** level `v` ko `v / 2` bana deta hai, neeche round karke.

Kuch `c` levels **kharab** hain: aisa button kabhi nahi dabana jo kharab level par le jaaye. Level `s` kharab nahi hai.

Function `fewestPresses(M, s, t, a, b, broken)` likho (Python aur C me: `fewest_presses`) jo ye number lautaye.
