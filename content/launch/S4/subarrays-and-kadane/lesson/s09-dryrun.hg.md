Chalo Kadane haath se chalate hain. Ek juice stall ka 8 dinon ka profit, sau rupees me, `3, -5, 4, -1, 2, 1, -7, 5` hai, indexes 0 se 7 par.

Program har index ki 1 line print karta hai: element `x`, move (fresh ya extend), `cur`, `best` aur ab tak ka best block.

3 pal dekho:

- `i = 1` par `cur` 3 hai, to hum **jodte** hain, chahe `x = -5` ho. `cur` -2 ho jaata hai, aur `best` 3 rehta hai.
- `i = 2` par `cur` -2 hai, to hum 4 se **naya shuru** karte hain.
- `i = 6` par -7 `cur` ko -1 bana deta hai, par `best` `a[2..5]` se 6 rakhta hai. `i = 7` par hum 5 se naya shuru karte hain, aur 5 < 6.

| i | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
|---|---|---|---|---|---|---|---|---|
| a[i] | 3 | -5 | 4 | -1 | 2 | 1 | -7 | 5 |
| cur | 3 | -2 | 4 | 3 | 5 | 6 | -1 | 5 |
| best | 3 | 3 | 4 | 4 | 5 | 6 | 6 | 6 |

Play dabane se pehle `cur` wali row dhak do aur use khud bharo.
