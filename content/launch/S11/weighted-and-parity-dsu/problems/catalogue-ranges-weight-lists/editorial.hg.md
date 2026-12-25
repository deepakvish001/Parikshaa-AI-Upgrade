## Samasya

**Har report ke baad bachi hui weight lists gino, aur jo report koi list na chhode use phenk do.**

```text
Input    Output
3 4      16
1 10     2
5 8      NO
1 4      2
1 2 3
2 3 -2
1 3 5
1 3 1
```

Pehli report coins 1 aur 2 ko jodti hai, to coin 1 sirf 2 se 5 ho sakta hai. Coin 3 abhi bhi 4 weights ke saath free hai, to 16 lists hain.

## Samasya samjho

- Ek report do coins ko baandhti hai: ek ka weight chuno to doosra fix ho jaata hai.
- Bandhe hue coins ke group me theek ek free value hoti hai.
- Phenki gayi report kuch bhi nahi badalti.

> **Note:** Bina kisi report ke ginti saare `hi - lo + 1` ka product hai.

## Hal tak pahuncho

### Example 1: chhoti ranges wale do coins

Coin 1 ko 1 se 6 aur coin 2 ko 4 se 9 lo, to 36 lists. Report kehti hai coin 2, 5 bhaari hai. Coin 2 kam se kam 4 ho to coin 1 kam se kam -1, aur coin 2 zyada se zyada 9 ho to coin 1 zyada se zyada 4. 1 se 6 ke saath milakar 1 se 4 bachta hai, yaani 4 lists.

**Kyun ye example?** Sirf ek catalogue range se jawab nahi dikhta. Dono ko ek hi coin par le jaana padta hai.

### Brute force

Har possible weight list likho aur har report se filter karo. Ranges ek billion tak chaudi hon to ye shuru bhi nahi ho sakta.

### Optimal

Union-find rakho jisme `shift` coin se uske parent ka difference hai. Har root `[low, high]` bhi rakhta hai, wo values jo wo abhi le sakta hai. Roots ko `x_rb = x_ra + w` se jodo to `ra` ki nayi range `[low_ra, high_ra]` aur `[low_rb - w, high_rb - w]` ka intersection hai. Khaali ho to reject karo. Warna total ko dono purani lengths se divide karke nayi se multiply karo. Modulus prime hai aur har length usse chhoti, isliye inverse hamesha milta hai. Ek hi group ke andar ki report me sirf `pb - pa == d` check karo.

## Code likho

Input padho, `weightLists` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:catalogue-ranges-weight-lists-run]]

Time complexity O(q (log n + log M)) hai aur extra space O(n) hai.

Aam galti: Report accept hogi ya nahi, ye jaane bina root ki range badal dena, ya roots swap hone par range ko ulte sign se sarkana.

**Differences har group me ek free value chhodte hain, isliye har limit root par le ja sakte ho.**
