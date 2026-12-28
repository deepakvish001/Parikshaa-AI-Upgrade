## Samasya

**Har wish ke liye sabse kam layers dhoondho jinme milkar light ka kam se kam utna share ho.**

```text
Input           Output
1               1 0.640000
3 2 4           2 1.000000
0 4             0 0.000000
3 0             2 1.000000
0 0
0.64 0.65 0 1
```

Light 16 aur 9 hai. Ek layer ke baad share 0.64 hai, isliye wish 0.64 poori hoti hai aur 0.65 nahi.

## Samasya samjho

- Layer ki light uske singular value ka square hai.
- Kul light table ke saare numbers ke squares ka sum bhi hai.
- Wish ke barabar share kaafi hai.

> **Note:** Is share ko aksar explained energy kehte hain. Har column ka mean 0 ho to yahi principal components ka explained variance hai.

## Hal tak pahuncho

### Example 1: teen layers

Maano singular values 6, 3 aur 2 hain. Light 36, 9 aur 4 hai, kul 49. Shares hain 0, 36 / 49 = 0.7347, 45 / 49 = 0.9184 aur 1. Wish 0.9 ko 2 layers chahiye.

**Kyun ye example?** Bina square ke shares 6 / 11 = 0.5455 aur 9 / 11 = 0.8182 hote, aur wish 0.9 ko galti se 3 layers lagti.

### Brute force

Har wish ke liye phir se shuru karo aur layer par layer jodo. 20000 wishes aur 60 layers par ye 1.2 million tak chhote steps hain. Har wish ke liye singular values dobara nikalo to ye sach mein dheema ho jaata hai.

### Optimal

Ek case mein singular values sirf ek baar chahiye. Aage 0 lagane par shares ki badhti list banti hai. `np.searchsorted` saari wishes ke liye ek saath pehli jagah dhoondhta hai jo wish se kam nahi. Pehle wish mein se $10^{-9}$ ghatane par barabar share bhi pahuncha hua gina jaata hai.

## Code likho

Input padho, `layers_needed` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(m · n · s + q · log s), where s = min(m, n) hai aur extra space O(m · n + q) hai.

Aam galti: Rounded numbers ko seedha compare karna. Share 0.9 ki jagah 0.8999999999999999 aa sakta hai, aur tab ek layer zyada chhap jaati hai.

**Square karo, jodo, divide karo, aur rounding ke liye thodi jagah chhodo.**
