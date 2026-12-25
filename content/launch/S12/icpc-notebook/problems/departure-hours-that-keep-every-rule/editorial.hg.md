## Samasya

**Har boat ke liye ek whole hour chuno taaki uski window aur saare pair rules maane jaayein.**

```text
Input     Output
2 3 2     YES
1 3       3 1
1 3
1 1 2 4
3 1 2 2
```

Boat 1 ko boat 2 se kam se kam 2 hours baad hona hai, aur sum zyada se zyada 4 ho sakta hai. Hours 3 tak hain, to ek hi choice 3 aur 1 hai.

## Samasya samjho

- Type 1 sum par cap lagata hai, type 2 bada sum maangta hai, type 3 do boats ka kram tay karta hai.
- Koi bhi sahi hours chalte hain.
- Kuch na chale to `NO` print karo.

> **Note:** Hours zyada se zyada 60 hain, to har hour 60 haan-ya-na sawalon se bataya ja sakta hai.

## Hal tak pahuncho

### Example 1: ek rule implications ki tarah

K = 4 aur rule t[u] + t[v] ≤ 5 lo. Agar t[u] kam se kam 2 hai to t[v] 4 tak nahi pahunch sakta. Agar t[u] kam se kam 3 hai to t[v] 3 tak nahi. Agar t[u] kam se kam 4 hai to t[v] 2 tak nahi. Har line me do haan-ya-na baatein hain.

**Kyun ye example?** Isse dikhta hai ki numbers wala rule do-do baaton ke jodon me kaise badalta hai.

### Brute force

Har window ke saare hours try karo. 300 boats aur 60 hours par ye kisi bhi computer ke bas ka nahi.

### Optimal

g(i, a) ka matlab "boat i ka t kam se kam a hai". g(i, a+1) se g(i, a) jodo, g(i, lo) ko true aur g(i, hi+1) ko false karo. Har rule aur ek boat ki har value a ke liye do literals ka matching clause likho. Phir dono directions ke saath implication graph banao, strongly connected components nikaalo, aur koi variable aur uska ulta ek hi component me ho to fail. Warna har boat apna sabse bada true threshold leti hai.

## Code likho

Input padho, `departures` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:departure-hours-that-keep-ever-run]]

Time complexity O((n + m) · K) hai aur extra space O((n + m) · K) hai.

Aam galti: thresholds ke beech ki chain bhool jaana, ya implication ko uske contrapositive ke bina jodna.

**Chhota integer true-false thresholds ki ek line ban sakta hai.**
