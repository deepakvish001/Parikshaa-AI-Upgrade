## Samasya

**Saanp ko chalao aur crash hone tak har move ke baad score print karo.**

```text
Input     Output
3 3 2 5   1
0 1       2
1 1       2
RDLLU     -1
```

Saanp right jakar pehli mithai khata hai, neeche jakar doosri, phir left chalta hai, aur agla move board se bahar jata hai.

## Samasya samjho

- Board par sirf list ki agli mithai hoti hai.
- Khate waqt tail wahi rehti hai; warna tail wali cell pehle khali hoti hai.
- Board se bahar jana ya body se takrana -1 ke saath game khatam karta hai.

> **Note:** Jis cell ko tail ne abhi chhoda hai usme jana surakshit hai. Steps ka ye kram kai jawab tay karta hai.

## Hal tak pahuncho

### Example 1: chaar cells ka square

Length 4 ka saanp 2 by 2 board bharta hai, aur tail head ke bagal me hai. Head tail wali cell par jata hai. Wahan mithai nahi, to pehle tail hatti hai aur move surakshit hai. Saanp aise hamesha ghoom sakta hai.

**Kyun ye example?** Yahi case hai jahan galat kram me check karne se jhootha crash milta hai.

### Brute force

Cells ki list rakho aur har move par usme dhoondho. 50000 cells ke saanp aur 100000 moves par ye arbon steps hain.

### Optimal

Move me ek head judta hai aur, khana na ho to, ek tail hatti hai, isliye deque sahi hai. Unhi cells ka set ya flags ki grid batata hai ki cell bhari hai, constant time me. Har move par naya head nikalo, dekho ki wo khata hai ya nahi, nahi to tail khali karo, phir deewar aur flag check karo, aur tabhi head jodo.

## Code likho

Input padho, `playSnake` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-snake-on-the-board-run]]

Time complexity O(m + f + R·C) hai aur extra space O(R·C) hai.

Aam galti: tail hataane se pehle naye head ko body se check karna.

**Kram queue me rakho aur maujoodgi set me.**
