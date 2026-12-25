## Samasya

**Raaste par trolley ki har trip ke liye batao ki kul kitna koyla giraya gaya.**

```text
Input         Output
4 5           2
1 1 2         7
1 4 3 5 20    10
2 4 3 2
1 2 2 10 12
2 4 3 2
2 3 4 2
```

Teesri trolley ulti direction me jaati hai. Cave 2 use der se milti hai, 12 tonne ke saath, to 22 kat kar 12 ho jaata hai aur 10 tonne girte hain.

## Samasya samjho

- `p` tree deta hai: har cave ke upar wali cave.
- Kind 1 ki line raaste ke saare posts ke numbers badal deti hai.
- Kind 2 ki line directed hai: `u` se `v` aur `v` se `u` ka answer alag ho sakta hai.

> **Note:** Giraya hua koyla = shuru ka load plus joda hua sab koyla minus aakhir ka load. To sirf final load chahiye.

## Hal tak pahuncho

### Example 1: do posts, dono directions me

Post P 4 jodta hai, limit 10. Post Q 5 jodta hai, limit 7. P phir Q: zyada se zyada min(10 + 5, 7) = 7 bachta hai. Q phir P: zyada se zyada min(7 + 4, 10) = 10 bachta hai. Dono taraf 9 judta hai. 3 wali trolley ant me 7 ya 10 rakhti hai.

**Kyun ye example?** Joda hua koyla dono taraf ek hi hai, par limit nahi, isliye block ko do limits chahiye.

### Brute force

Har raaste par post by post chalo. 60000 caves ki line aur 30000 lines me ye 1800 million steps hain.

### Optimal

"A1 jodo, zyada se zyada B1 rakho" ke baad "A2 jodo, zyada se zyada B2 rakho" ka matlab hai "A1 + A2 jodo, zyada se zyada min(B1 + A2, B2) rakho". To har block ek pair hai. Tree ko heavy chains me kaato, har chain par segment tree. Node me A aur dono directions ki limit rakho. `k` posts set karne par `(k·a, c)` milta hai, kyunki `a` kabhi negative nahi. Trip `u` se upward limits ke saath chadhti hai, phir downward limits ke saath `v` tak utarti hai. Neeche jaane wale pieces `v` se upar ki taraf milte hain, to unhe reverse me lo.

## Code likho

Input padho, `coalThrown` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:coal-thrown-off-the-trolley-run]]

Time complexity 1.5 hai aur extra space O(n) hai.

Aam galti: lazy mark me 0 ko "yahan kuch pending nahi" ka sign banana. `a = 0` wala post bhi asli post hai aur uski limit asli hai.

**Agar do rules milkar usi shape ka rule bante hain, to segment tree unhe rakh sakta hai; tree ke raaste ke liye dono directions rakho.**
