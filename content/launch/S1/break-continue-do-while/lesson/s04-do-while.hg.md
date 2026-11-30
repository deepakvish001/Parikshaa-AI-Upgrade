`while` loop pehle jaanchta hai, isliye uski body **zero** baar bhi chal sakti hai. `do-while` loop pehle body chalata hai aur baad me jaanchta hai, isliye body **kam se kam ek baar** chalti hai:

```text
do {
    body
} while (condition);
```

Ant me semicolon dekho; iske bina code compile nahi hota.

Udaharan 3 n ke digits `do-while` se aur `while` se ginta hai. Dono ek jawab dete hain, n = 0 ko chhod kar:

| n | do-while | while |
|---|---|---|
| 4096 | 4 | 4 |
| 7 | 1 | 1 |
| 0 | 1 | 0 |

0 me ek digit hai, isliye `do-while` sahi hai. `while` me `b > 0` shuru se jhooth hai, aur body kabhi nahi chalti.

`do-while` tab use karo jab pehla round har haal me hona ho: aise number ke digits jo 0 ho sakta hai, ek baar dikhaya menu, ya input tab tak dobara padhna jab tak sahi na ho. Ye teeno loops me sabse kam dikhta hai; shak ho to `while` ya `for` use karo.
