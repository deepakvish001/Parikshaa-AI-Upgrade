## Samasya

**Bina barabar padosi wali gol plantings gino jinme saari k kisme hon.**

```text
Input   Output
4 3     12
```

3 kismon se 4 kyaari ke 2^4 + 2 = 18 sahi ghere hain. 2 kismon se 1 + 1 = 2. To jawab 18 - 3 · 2 + 3 · 0 = 12 hai.

## Samasya samjho

- Kyaariyan ghere me hain, to kyaari n aur kyaari 1 padosi hain.
- Saari k kisme aani chahiye.
- n 10^12 ho sakta hai, to sirf exponent n par nirbhar ho sakta hai.

> **Note:** Agar k > n ho to sum apne aap 0 aata hai.

## Hal tak pahuncho

### Example 1: kyaariyon ka triangle

3 kyaari aur 3 kism lo. Sab alag honi chahiye, to 3! = 6 plans hain. Formula: 3 kisme 8 - 2 = 6 ghere deti hain, 2 kisme 1 - 1 = 0, to jawab 6 hai.

**Kyun ye example?** Vishham ghera dikhata hai ki doosre term ka sign zaroori hai.

### Brute force

Saare k^n plans try karo. 20 kyaari aur 4 kism par hi 10^12 plans ho jaate hain.

### Optimal

n kyaari ke ghere ke c kismon se (c - 1)^n + (-1)^n · (c - 1) sahi plans hain. Gayab kismon par inclusion-exclusion lagao: k - c ko C(k, c) tareekon se chhodo aur ghere ko sign (-1)^(k - c) do. Har power me karib 40 multiplications lagte hain, aur k + 1 terms hain. Binomials inverses se ek ke baad ek banao.

## Code likho

Input padho, `countGardens` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:clock-garden-every-flower-used-run]]

Time complexity O(k log n) hai aur extra space O(k) hai.

Aam galti: k · (k - 1)^(n - 1) lagana, jo seedhi line ke liye hai aur kyaari n ko kyaari 1 jaisa hone deta hai.

**Pehle "zyada se zyada itne rang" gino, phir na lage hue hatao.**
