## Samasya

**Bahut bade n ke liye chhote prime modulo binomials ka ek tukda jodo.**

```text
Input    Output
3 2      2
10 0 4   1
7 2 5
```

Sample 1 me pehla sum 386 hai (bacha 2), doosra 112 (bacha 1).

## Samasya samjho

- `p` prime hai, to Lucas theorem lagti hai.
- `n` 10^18 tak ho sakta hai, to `k` par loop mumkin nahi.
- Range do sum ka fark hai jo 0 se shuru hote hain.

> **Note:** Lucas: `n` aur `k` ko base `p` me likho; `C(n,k)` modulo `p` har jagah ke `C(n digit, k digit)` ka product hai, aur `k` ka digit bada ho to 0.

## Hal tak pahuncho

### Example 1: base 3 me do digits

p = 3, n = 4 ke digits (1,1), K = 2 ke digits (0,2). Upar wala k1 = 0 poora low block deta hai, 2^1 = 2. Baad ke terms k1 = 1 maangte hain jo K se upar hai. S(2) = C(4,0)+C(4,1)+C(4,2) = 11, yaani 3 se 2; walk bhi 2 deta hai.

**Kyun ye example?** Ek upar wala digit poore blocks aur aadhe block dono ko dikha deta hai.

### Brute force

Pascal triangle ki row n banao aur jodo. n = 10^18 par row ki memory bhi nahi.

### Optimal

`k = p·k1 + b` todo. K ke upar wale hisse se chhote saare `k1` har low digit lete hain: `(S(K1) − C(n1,K1))·2^a`. Block `k1 = K1` low digit `b` tak leta hai: `C(n1,K1)·Σ C(a,0..b)`. To upar se padha har digit do numbers update karta hai: sum aur akela term. p² ki tables dono factor turant deti hain.

## Code likho

Input padho, `rangeChoices` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:maths-shop-token-range-remaind-run]]

Time complexity O(p² + q · log n) hai aur extra space O(p²) hai.

Aam galti: har `k` par alag Lucas lagana, jo seedhe jod jitna hi slow hai.

**Term agar digits par toot-ta hai, to uska prefix sum bhi digits par chalta hai.**
