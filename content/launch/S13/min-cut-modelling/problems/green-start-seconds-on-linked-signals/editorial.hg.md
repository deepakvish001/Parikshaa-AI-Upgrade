## Samasya

**Har signal ko ek green second do taaki signals ka kharch aur links ka kharch milkar sabse kam ho.**

```text
Input      Output
3 3 3      7
5 1 4 6
7 5 2 1
3 6 6 2
1 2 1 4
2 3 0 2
3 1 -1 3
```

Har signal ka sabse sasta second 1 + 1 + 2 = 4 deta hai, par tab signal 2, signal 1 ke hisaab se 1 second late hai, jiske 4 aur lagte hain. Signal 2 ko second 2 par laane se wahan 1 aur, aur doosre link par 2 lagte hain: kul 7.

## Samasya samjho

- Link sirf ek direction me dekhta hai: jaldi hone ka koi kharch nahi.
- `d` negative ho sakta hai, to link lagbhag har chunaav par kuch le sakta hai.
- Kharch ki rows kisi bhi tarah upar neeche ho sakti hain.

> **Note:** Rows ka koi shape nahi hai, isliye signals ko ek ek karke hilana atak sakta hai.

## Hal tak pahuncho

### Example 1: ek link jo range ke bahar jaata hai

K = 2, `x[i]` = 1, `x[j]` = 0, d = -2 aur w = 3 lo. Deri 0 - 1 + 2 = 1 hai. y ≤ 0 aur y > 1 - 2 wali values sirf y = 0 hai. Ye 1 se kam hai, to iski edge source se shuru hoti hai.

**Kyun ye example?** y = 0 ko chhod dene se ye link free ho jaata.

### Brute force

Seconds ke `21^40` combinations hain.

### Optimal

Node (i, k) source side par tab hai jab `x[i] ≥ k`. (i, x) se (i, x + 1) ki edge `cost[i][x]` ki hai aur tab cut hoti hai jab `x[i] = x`. Peeche ki unlimited edges pakka karti hain ki har row ek hi jagah kate. Deri un y ki ginti hai jahan `x[j] ≥ y` aur `x[i] < y - d`, to d + 1 se K tak har y, (j, y) se (i, y - d) tak `w` ki ek edge deta hai. y ≤ 0 ho to source lo, y - d > K ho to sink.

## Code likho

Input padho, `cheapestTiming` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:green-start-seconds-on-linked-run]]

Time complexity one minimum cut on n · K nodes and about n · K + 2 · m · K edges hai aur extra space O(n · K + m · K) hai.

Aam galti: sirf rows ke andar wali edges rakhna. Tab siron par deri free ho jaati hai.

**Number haan-ya-na sawaalon ki chain hai, aur farq shifted edges ka set hai.**
