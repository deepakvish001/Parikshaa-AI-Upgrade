## Samasya

**Har visitor ke liye batao ki coupon ke saare inaam bade se chhote likhne par position k par kya hai.**

```text
Input     Output
4 2       7
5 1 7 1   3
2 1
2 3
```

Lucky number 2 ke inaam upar se 7, 5, 3 aur 3 hain. Position 1 par 7 aur position 3 par 3.

## Samasya samjho

- Har coupon apna inaam deta hai, chahe kisi aur par same number ho.
- `k = 1` sabse bada inaam maangta hai, `k = n` sabse chhota.
- Visitors dibbe ko nahi badalte.

> **Note:** Inaamon ki list kabhi banti hi nahi; tree sirf unhe ginta hai.

## Hal tak pahuncho

### Example 1: teen bit ke coupons aur doosri position

Coupons 4, 5 aur 1 hain, lucky number 1 hai aur `k` 2 hai. Inaam ka upar wala bit 1 ho iske liye 1 se shuru hone wala coupon chahiye: do hain, 4 aur 5, to udhar jao. Agla bit: 1 ke liye beech ka bit 1 wala coupon chahiye, koi nahi, to bit 0. Aakhri bit: coupon 4 se 1 milta hai aur wahan ek hi coupon hai, 2 se kam, to use chhodo aur coupon 5 lo. Inaam 4 hai.

**Kyun ye example?** Isme dono chaalein dikhti hain: badi taraf me jaana aur use chhodna.

### Brute force

Har visitor ke liye saare inaam banakar sort karo. Limits par ye karib 13 billion comparisons hain.

### Optimal

Bits upar se compare hote hain, to current bit 1 wale saare inaam 0 walon se pehle aate hain. Coupons ki trie me `x` ke bit ke ulte child me theek 1 wale inaam hain. Usme kam se kam `k` hon to jawab andar hai. Warna wo saare pehle aate hain: unki ginti `k` se ghatao aur doosra child lo. 30 bits ke baad inaam pata hai.

## Code likho

Input padho, `kthPrizes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:mela-coupon-kth-best-prize-run]]

Time complexity O(30 (n + q)) hai aur extra space O(30 n) hai.

Aam galti: coupons ki jagah alag numbers ginna, jisse baad ki har position khisak jaati hai.

**Trie me counts ho to best wali greedy walk kisi bhi rank wali walk ban jaati hai.**
