## Samasya

**Timetable wali vans se sabse pehla arrival nikaalo, jahan badalne par sorting lagti hai aur baithe rehne par nahi.**

```text
Input        Output
3 2 1 3 0    80
10 0 1440
30 0 1440
0 0 1440
3 10 100 5
1 2 3
20 50
2 40 15 10
2 3
10
```

Minute 10 tak sort hokar chitthi pehli van me office 2 se hoti hui 80 par pahunchti hai.

## Samasya samjho

- Sorting room ek calendar hai: shuru ka minute deta hai to khatam ka minute milta hai, aur der se shuru karke pehle khatam nahi hota.
- Ek van ki trips apna kram rakhti hain, to kisi stop par andar hone ka sabse pehla time hi kaam ka hai.
- Office ka time aur van ke andar ka time alag cheezein hain.

> **Note:** Jawab `2^31` se bada ho sakta hai, to 64-bit numbers lo.

## Hal tak pahuncho

### Example 1: har office ka ek time kyun kaafi nahi

Office 2 par sorting 500 minute leti hai. Ek van 1, 2, 3 jaati hai, 1 se minute 0 par nikalti hai aur har safar 10 minute ka hai. Baithe rehne par chitthi minute 20 par 3 par hai. Jo solution sirf "minute 10 par office 2" yaad rakhe, wo dobara sort karega aur van chhoot jayegi.

**Kyun ye example?** Ek hi office par ek hi minute, andar ho ya bahar, alag bhavishya deta hai.

### Brute force

Har van ki har trip par tab tak chalo jab tak kuch behtar na ho. Har van ki das lakh trips ke saath ye namumkin hai.

### Optimal

Har office ka ek node aur har van stop ka ek node banao. On-board node se chitthi utar sakti hai (usi minute, office node) ya aage ja sakti hai (agla stop node). Office node par sorting ka khatam hona kaam ke minute ginkar nikaalo: ghadi ko "ab tak ke kaam ke minute" me badlo, `s` jodo, aur wapas badlo. Is office wali har route position ke liye pehli usable trip `ceil((ready − first) / p)` hai, agar wo `r` se kam ho. Dijkstra har office ko ek baar settle karta hai, to har route position se ek baar hi chadhte hain.

## Code likho

Input padho, `earliestArrival` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:mail-vans-sorting-rooms-run]]

Time complexity O((n + K) log K), K is the total route length hai aur extra space O(n + K) hai.

Aam galti: sirf office ke time rakhna, jisse har stop par sorting zabardasti lag jaati hai.

**Jab baithe rehna badalne se sasta ho, to gaadi bhi state ka hissa hai.**
