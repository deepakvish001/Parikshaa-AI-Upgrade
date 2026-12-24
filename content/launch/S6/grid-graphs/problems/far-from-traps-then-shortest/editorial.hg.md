## Samasya

**Trap se sabse nazdeek pal ko jitna ho sake door rakho, phir sabse kam steps lo.**

```text
Input   Output
3 3     2 4
.X.
S.E
...
```

Upar wala trap beech ke square ko khatarnaak banata hai. Neeche wali row ka route safety 2 deta hai aur 4 steps leta hai.

## Samasya samjho

- Danger distance chattaano ko nahi dekhti aur sabse paas wale trap se naapi jaati hai.
- Safety route ke sabse bure square ki hai.
- Safety lambai se zyada zaroori hai.

> **Note:** Jo square bade d ke liye safe hai wo har chhote d ke liye bhi safe hai, isliye d badhne par routes sirf ghatte hain.

## Hal tak pahuncho

### Example 1: alag safety wale do routes

Maan lo chhote route ke squares ki danger distance 3, 1, 3 hai aur lambe ki 3, 2, 2, 2, 3. Unki safety 1 aur 2 hai, to lamba route jeetta hai, chahe steps zyada hon.

**Kyun ye example?** Isse dikhta hai ki sabse chhota route pehle nahi chun sakte.

### Brute force

Har square ko har trap se milao aur phir har safety value ko apne search ke saath aazmaao. Dono hisse 100000 squares ke liye bahut bade ho jaate hain.

### Optimal

Saare traps ko distance 0 par queue me daalkar BFS shuru karo. Isse ek hi pass me har danger distance milti hai. Safety d wala route har chhoti value par bhi chalta hai, isliye 1 se `S` ki danger ke beech d par binary search karo. Har guess kam se kam d danger wale squares me saada search hai. Aakhri safal guess dono numbers deta hai.

## Code likho

Input padho, `safestRoute` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:far-from-traps-then-shortest-run]]

Time complexity O(n · m · log(n + m)) hai aur extra space O(n · m) hai.

Aam galti: sabse chhote route ke steps print karna, ya chattaano se danger ka failna rokna.

**Saare sources se ek baar search karo, phir jis quality ki guarantee chahiye us par binary search.**
