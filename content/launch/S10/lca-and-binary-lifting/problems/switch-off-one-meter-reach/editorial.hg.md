## Samasya

**Poles ki har range ke liye ek meter band karke baaki ki sabse badi distance ko jitna ho sake chhota karo.**

```text
Input         Output
7 4           5
1 2 3 1 5 6   1
1 7           0
2 4           4
4 5
3 6
```

Poles pole 1 ke neeche teen-teen ki do chains banate hain. Saaton meters me ends 4 aur 7 ki doori 6 hai. 4 ke bina poles 3 aur 7 ab bhi 5 door hain, aur 7 ke bina 4 aur 6 bhi 5 door hain. To jawab 5 hai.

## Samasya samjho

- Group un poles ka hai jinke number `l` se `r` tak hain, koi route nahi.
- Band kiye gaye pole se signal ab bhi guzarta hai.
- Theek ek meter band hota hai, to do ke group ka jawab 0 hai.

> **Note:** Sabse door pair `a`, `b` ho to koi aur meter band karne par dono bache rehte hain, to spread wahi rehta hai.

## Hal tak pahuncho

### Example 1: ek bahut door wala meter

Chain 1-2-3-4-5-6 lo aur group 1..3: ends 1 aur 3, distance 2. 1 ke bina 1 bachta hai, 3 ke bina bhi 1. To jawab 1 hai. Meter 2 band karne ka koi fayda nahi.

**Kyun ye example?** Isse dikhta hai ki beech wala meter spread nahi badalta, jabki koi bhi end badalta hai.

### Brute force

Group ka har meter band karke bache har pair ko naapo. 20000 meters ke group me ek choice ke liye hi karib 200 million pairs hain.

### Optimal

Hatane layak sirf `a` ya `b` hai, jahan `a`, `b` farthest pair hai. Do sets ke union ka farthest pair ya to unke purane pairs me se ek hai, ya har set se ek end leta hai. To pole numbers par sparse table har power-of-two length wali range ka pair rakh sakta hai, aur do blocks koi bhi range cover karte hain. `off` ke bina range do ranges hain. Har distance ko lowest common ancestor chahiye, jo depth-first order par sparse table se constant time me milta hai.

## Code likho

Input padho, `reachAfterOneOff` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:switch-off-one-meter-reach-run]]

Time complexity O(n log n + q) hai aur extra space O(n log n) hai.

Aam galti: dono ends me se sirf ek ko try karna.

**Maximum chhota karne ke liye use banane wali cheez hi hatani padti hai.**
