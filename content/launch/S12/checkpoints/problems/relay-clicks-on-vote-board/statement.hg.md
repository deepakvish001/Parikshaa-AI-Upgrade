Counting hall me ek purana vote board hai. Har digit ki jagah par saat light bars hain, naam `a` se `g`, aur har digit ye bars jalata hai:

| digit | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 |
|---|---|---|---|---|---|---|---|---|---|---|
| bars | `abcdef` | `bc` | `abdeg` | `abcdg` | `bcfg` | `acdfg` | `acdefg` | `abc` | `abcdefg` | `abcdfg` |

Board vote count ko bina leading zeros ke dikhata hai: number ke left wali jagah band rehti hai. Count `0` khud ek digit `0` dikhata hai. Jab bhi koi bar jalta ya bujhta hai, uska relay ek baar click karta hai.

Board par `a` dikh raha hai. Ek ek karke votes jodte hain jab tak `b` na dikhe. **Saare clicks gino.**

Function `boardClicks(a, b)` likho (Python aur C me: `board_clicks`).
