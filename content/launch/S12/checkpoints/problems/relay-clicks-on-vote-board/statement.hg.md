**Saat bar wale board par `a` dikh raha hai. Ek ek karke votes jodte hain jab tak `b` na dikhe. Saare clicks gino.**

Har digit ki jagah par saat light bars hain, naam `a` se `g`, aur har digit ye bars jalata hai:

| digit | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 |
|---|---|---|---|---|---|---|---|---|---|---|
| bars | `abcdef` | `bc` | `abdeg` | `abcdg` | `bcfg` | `acdfg` | `acdefg` | `abc` | `abcdefg` | `abcdfg` |

- Board number ko bina leading zeros ke dikhata hai: uske left wali jagah band rehti hai.
- Count `0` khud ek digit `0` dikhata hai.
- Jab bhi koi bar jalta ya bujhta hai, uska relay ek baar click karta hai.

Function `boardClicks(a, b)` likho (Python aur C me: `board_clicks`).
