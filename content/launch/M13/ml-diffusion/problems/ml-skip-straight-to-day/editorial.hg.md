## Samasya

**Us program ko theek karo jise batch ki har photo ko ek hi step mein uske apne din tak kharab karna hai.**

```text
Input       Output
1           1.400000 0.400000 -0.600000
2 1 1 3 2   1.321780 0.435890 0.464110
0.81 0.36
2 1
1 2 -1
0.5 0 1
1 -1 0
2 1 -1
```

Photo 1 day 2 ka share 0.36 leti hai, isliye uske weights 0.6 aur 0.8 hain. Photo 2 day 1 ka 0.81 leti hai.

## Samasya samjho

- `days` 1 se ginta hai aur `share` 0 se, isliye starter ka `days - 1` sahi tha.
- Ek photo ka ek din hai, uske saare channels aur pixels ke liye wahi.
- Dono weights ke squares ka jod 1 hota hai.

> **Note:** Variance 1 wale noise ko us square root se multiply karne par variance theek 1 minus share aata hai. Isliye noise ko bhi root chahiye.

## Hal tak pahuncho

### Example 1: barabar size ka batch jo galti chhupata hai

Do photos, ek row aur do columns, shares 1 aur 0, saaf values 5 aur noise 1. Sahi jawab mein ek row 5 ki aur ek row 1 ki hai. Toota program dono rows mein 5 aur 1 deta hai: har column ko ek photo ka weight mil gaya.

**Kyun ye example?** Shares 1 aur 0 hone se galat axis turant dikh jaata hai.

### Brute force

Ek ek photo ke din ke saath loops sahi hain, par jab asli batch mein millions numbers hon to dheeme hain.

### Optimal

NumPy shapes ko daayein se milata hai, isliye `(N,)` columns se milta hai. Shape `(N, 1, 1, 1)` photos se milti hai aur baaki par phail jaati hai. Phir dono weights ka square root lo.

## Code likho

Input padho, `spoil_batch` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(N C H W) hai aur extra space O(N C H W) hai.

Aam galti: Sirf ek photo ke batch se test karna. Shape ki galti wahan dikh hi nahi sakti.

**Multiply karne se pehle har photo ke number ko photo wali shape do.**
