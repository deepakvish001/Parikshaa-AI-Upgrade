## Samasya

**Har sawaal ke liye theek `j` gift coupons ka chance, wapas daal kar aur rakh kar, batao.**

```text
Input     Output
2         838525257 798595483
5 2 2 1   1 1
4 4 2 2
```

Wapas daalne par dono draws independent hain, to 2·(2/5)·(3/5) = 12/25. Rakhne par 10 jodon me se 6 me ek gift hai, to 3/5.

## Samasya samjho

- Wapas daalna: har draw ko wahi box milta hai.
- Rakhna: nikla coupon chala gaya, to aage ke chance badal jaate hain.
- Values modulo 998244353 print hote hain.

> **Note:** Wapas daalne par `j`, `g` se bada ho sakta hai, kyunki wahi gift coupon dobara aa sakta hai.

## Hal tak pahuncho

### Example 1: chaar ke box se teen draws

4 coupons, 2 gifts, 3 draws, theek 2 gifts. Wapas: 3 orders, har ek (1/2)^3, total 3/8. Rakhna: C(4,3) = 4 sets me se C(2,2)·C(2,1) = 2 acche, total 1/2.

**Kyun ye example?** Ek hi sawaal par dono niyam alag jawab dete hain, to inhe mila nahi sakte.

### Brute force

Har gift aur not gift sequence ko uske chance ke saath follow karo. Sahi hai, par 2^k sequences hain.

### Optimal

Wapas wale draws independent hain, to `j` gifts wale ek order ka chance `g^j (n−g)^(k−j) / n^k` hai, aur `C(k,j)` orders hain. Bina wapas daale saare `C(n,k)` sets barabar likely hain, aur `C(g,j)·C(n−g,k−j)` acche hain. Factorials aur inverse factorials 200000 tak ek baar banao aur inverse ke liye Fermat power lo.

## Code likho

Input padho, `couponChances` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:maths-lucky-coupons-two-ways-run]]

Time complexity O(N + q · log N), N = 2·10^5 hai aur extra space O(N) hai.

Aam galti: ye bhoolna ki non gift coupons kam hon to `C(n−g, k−j)` 0 hota hai.

**Wapas daalna independent draws deta hai; rakhna ek random set.**
