## Samasya

**Expected time nikaalo jab tak beaker khaali ho ya usme kam se kam `N` drops hon, jab wo ek drop khota hai ya `k` tak paata hai.**

```text
Input   Output
4 1 2   3
1 1     4
1 2
```

Teen equations 1, 2 aur 3 drops ke liye 3, 4 aur 3 deti hain.

## Samasya samjho

- Drops `N` se aage bhi jaa sakti hain; tab bhi experiment khatam hota hai.
- `N` 10^18 tak hai, par weights sirf `k + 1` hain.
- Saare jawab prime ke modulo fractions hain.

> **Note:** f(y) ko N - y drops ka jawab maano. Tab y ≤ 0 ke liye f(y) = 0, aur f(N) = 0 bhi.

## Hal tak pahuncho

### Example 1: N = 3, weights 1 aur 2

Yahan f(1) = c. 2 drops ki equation 3c = 3 + 1·f(2) + 2·0 hai, to f(2) = 3c - 3. 1 drop ki equation f(3) = 3f(2) - 3 - 2c = 7c - 12 deti hai. Ye 0 hona chahiye, to c = 12/7 aur f(2) = 15/7.

**Kyun ye example?** Ek hi unknown kaafi hai, jabki ends do hain.

### Brute force

Drops ki har ginti ki ek equation. Ek ek karke chalne me bhi 10^18 steps lagte hain.

### Optimal

x drops ki equation me x se neeche ek hi term hai. To wo f(y), f(y-1), ..., f(y-k) se f(y+1) deti hai, hamesha A + B·c ke roop me. Constant hatane ke liye do padosi equations ghatao: ab f order k + 2 ka ek linear rule maanta hai. Is rule ke polynomial ke modulo x^y batata hai ki f(y) pehle terms se kaise banta hai. Ise y = N ke liye nikaalo, value 0 rakho, aur c paao. Phir yahi y = N - s ke liye karo.

## Code likho

Input padho, `expectedMinutes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:beaker-dries-or-overflows-run]]

Time complexity O(q · k² · log N) hai aur extra space O(k) hai.

Aam galti: khaali end se shuru karna. Wahan ek nahi, k values unknown hain.

**Recurrence us end se shuru karo jahan sirf ek value unknown ho.**
