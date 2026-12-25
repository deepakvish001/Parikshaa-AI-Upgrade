## Samasya

**Wo trios gino jinki teeno jodiyan saath kaam kar chuki hon ya teeno nahi.**

```text
Input   Output
5 4     3
1 2
2 3
1 3
3 4
```

Partners ki ginti 2, 2, 3, 1, 0 hai. d(4 - d) ka jod 4 + 4 + 3 + 3 + 0 = 14 hai, to 7 trios mixed aur 10 - 7 = 3.

## Samasya samjho

- Trio teen actors ka set hai, order nahi.
- Har jodi ya to saath kaam kar chuki hai ya nahi.
- Jawab lagbhag 1.7 x 10^14 ho sakta hai, to 64 bits.

> **Note:** Jawab sirf is par depend karta hai ki har actor ke kitne partners hain.

## Hal tak pahuncho

### Example 1: chaar actors

4 actors aur sirf jodi 1, 2 lo. Actor 1 aur 2 ka d = 1 hai, dono se 1 x 2 = 2, baaki se 0. Jod 4, to 2 trios mixed. Kul 4 me se 2 balanced: {1, 3, 4} aur {2, 3, 4}.

**Kyun ye example?** Ek jodi sirf un trios ko todti hai jinme wo hai, jo aasani se dikhta hai.

### Brute force

Har trio check karo. 100000 actors me ye lagbhag 1.7 x 10^14 trios hain.

### Optimal

Mixed trios ko unke corners se gino. Corner wo actor hai jisne trio ke baaki do me se ek ke saath kaam kiya aur doosre ke saath nahi. 1 ya 2 worked jodiyon wale trio me theek do corners hote hain, balanced me koi nahi. d partners wala actor d x (n - 1 - d) choices me corner hai. Sab jodo, aadha karo, aur C(n, 3) se ghatao. Ye ek cheez ko do tarah se ginna hai.

## Code likho

Input padho, `sameTrios` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:maths-film-set-all-or-none-tri-run]]

Time complexity O(n + m) hai aur extra space O(n) hai.

Aam galti: n - 1 - d ki jagah n - d likhna, ya aadha karna bhoolna.

**Trio ginna mushkil ho to ek corner se jodiyan gino aur dekho har trio kitni baar dikha.**
