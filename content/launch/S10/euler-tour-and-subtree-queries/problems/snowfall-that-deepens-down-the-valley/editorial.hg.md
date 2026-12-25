## Samasya

**Aisi barfein sambhalo jo neeche jaate hue zyada girti hain, aur subtree ka total batao.**

```text
Input     Output
4 4       29
1 2 2     28
1 1 1 2
1 2 5 0
2 1
2 2
```

Gaon 3 aur 4, gaon 1 se do step aur gaon 2 se ek step neeche hain. Pehli barf gaon 1 se 4 ko 1, 3, 5 aur 5 cm deti hai, aur doosri gaon 2, 3, 4 me 5 cm jodti hai. To 1 se total 29 aur 2 se 28.

## Samasya samjho

- v par girne wali barf sirf v aur uske neeche ke gaon ko lagti hai.
- Har sadak neeche raashi k se badhti hai.
- Query w ke poore subtree ko jodti hai.

> **Note:** Barf w ke upar, w par, ya uske subtree ke andar se shuru ho sakti hai.

## Hal tak pahuncho

### Example 1: upar aur andar se barf

Road 1, 2, 3 lo. 1 par x = 1, k = 1 wali barf 1, 2, 3 deti hai. 3 par x = 4 wali barf gaon 3 me 4 jodti hai. 2 par poochho to upar se (2 + 3) aur neeche se 4, yaani 9.

**Kyun ye example?** Ek query me dono tarah ki barf aati hai, jinke formula alag hain.

### Brute force

Barf har gaon me alag jodo aur query par alag-alag jodo. 50000 gaon aur 40000 events par ye karib 2 billion steps hain.

### Optimal

v ke neeche u ke liye raashi x + k(depth[u] - depth[v]) = (x - k depth[v]) + k depth[u] hai. Agar v, w par ya upar hai to w ka poora subtree isse paata hai, total size[w](x - k depth[v]) + k sumDepth[w]. x - k depth[v] aur k ke sums blocks par range update se rakho aur w ki position par padho. Agar v, w ke strictly neeche hai to poori barf andar hai, fixed total size[v] x + k(sumDepth[v] - depth[v] size[v]). Ise v ki position par jodo aur w ko chhodkar uske block ka sum lo.

## Code likho

Input padho, `snowTotals` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:snowfall-that-deepens-down-the-run]]

Time complexity O((n + q) log n) hai aur extra space O(n) hai.

Aam galti: w par giri barf ko do baar ginna, ek baar upar se aur ek baar neeche se.

**Updates ko query ke ancestor aur descendant me baanto, aur har kism ek saadha data structure ban jaati hai.**
