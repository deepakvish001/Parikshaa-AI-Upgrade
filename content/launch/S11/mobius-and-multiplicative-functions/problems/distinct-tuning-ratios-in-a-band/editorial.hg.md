## Samasya

**Closed band ke andar q ≤ n wali alag values p/q gino.**

```text
Input       Output
1           3
5 1 3 1 2
```

q 5 tak ho to 1/3 se 1/2 tak values 1/3, 2/5 aur 1/2 hain.

## Samasya samjho

- Barabar values ek baar gini jaati hain.
- Band ke dono ends allowed hain.
- Saari values zyada se zyada 1 hain.

> **Note:** 50 tak ragas hain, to har raga ka kaam kam hona chahiye.

## Hal tak pahuncho

### Example 1: repeats hatana

n = 6 aur band 1/2 se 1 lo. Saare pairs: q = 1 se 6 par 1, 2, 2, 3, 3, 4 hain, total 15. To F(6) = 15, F(3) = 5, F(2) = 3, F(1) = 1. Jawab 15 - 3 - 5 - 1 + 1 = 7, mu(1), mu(2), mu(3), mu(5), mu(6) se.

**Kyun ye example?** Isse dikhta hai ki g = 6 ka sign ek pair wapas jodta hai.

### Brute force

Saare p aur q try karo. Ek raga ke liye lagbhag 5 · 10^11 gcd.

### Optimal

F(m) band me q ≤ m wale saare pairs gine: floor(cq/d) ka sum minus floor((aq-1)/b) ka sum. gcd g wala pair F(n/g) me gine pair ka g guna hai, to reduced ginti mu(g) F(n/g) ka sum hai. n/g ki barabar values ek block banati hain, to F ko block ke mu sum se guna karo. Har F do floor sums hai, har ek Euclidean algorithm jitna tez.

## Code likho

Input padho, `countRatios` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:distinct-tuning-ratios-in-a-ba-run]]

Time complexity O(n + t · √n · log) hai aur extra space O(n) hai.

Aam galti: Neeche wale end ke liye floor(aq/b) lena, jisse end value chhoot jaati hai, ya poore block ke liye sirf ek g ka mu lena.

**Möbius repeats hatata hai, blocks time bachate hain, floor sum band ginta hai.**
