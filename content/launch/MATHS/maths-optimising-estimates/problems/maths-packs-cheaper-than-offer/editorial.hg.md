## Samasya

**Har offer ke liye kam rate wale aur bilkul barabar rate wale packs gino.**

```text
Input    Output
4 4      1 2
30 100   4 0
45 150   0 1
20 50    3 0
50 200
3 10
1 1
1 4
7 20
```

10 gram ke 3 rupaye wale offer me 200 gram ke 50 wala pack sasta hai, aur 100 ke 30 aur 150 ke 45 wale barabar hain.

## Samasya samjho

- Rate price ko gram se divide karke banta hai, exact.
- 100 gram ke 30 aur 150 gram ke 45 ek hi rate hain.
- Har offer ka jawab alag se hota hai.

> **Note:** `n` aur `q` dono 18000 hain, to slow language me har offer ke liye saare packs dekhna bahut slow hai.

## Hal tak pahuncho

### Example 1: do paas wale rates

5 / 7 ko 7 / 10 se compare karo. Cross multiply: 5 · 10 = 50 aur 7 · 7 = 49. 50 bada hai, to 5 / 7 mehenga rate hai. Division ki zaroorat hi nahi.

**Kyun ye example?** Dono rates 0.714 aur 0.700 hain, itne paas ki dikhe poore numbers wala test bina rounding ke faisla karta hai.

### Brute force

Har offer ke liye har pack test karo. Ye 300 million se zyada tests hain.

### Optimal

Positive numbers ke liye `a/b < c/d` wahi hai jo `a·d < c·b`, kyunki dono sides ko `b·d` se guna karne par kram nahi badalta. Har product zyada se zyada `10^18` hai, to 64 bits me aata hai. Packs ko isi test se ek baar sort karo. Phir ek offer ke liye saste packs pehle aate hain, barabar wale ek block banate hain, aur mehenge baad me. Do binary searches block ka shuru aur ant dhoondhte hain. Shuru pehla jawab hai, aur block ki length doosra.

## Code likho

Input padho, `countCheaper` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:maths-packs-cheaper-than-offer-run]]

Time complexity O((n + q) log n) hai aur extra space O(n) hai.

Aam galti: decimals compare karna. Bade numbers ke do alag fractions same double me round ho sakte hain. 32-bit product bhi overflow karta hai.

**Fractions compare karne ke liye kaafi bade type me cross multiply karo, divide kabhi nahi.**
