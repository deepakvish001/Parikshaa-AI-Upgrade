## Samasya

**Jeetne wale pehle moves gino, aur unme sabse chhota pluck batao.**

```text
Input     Output
4 3       3 2
3 2 2 1
```

Values 3, 2, 2 aur 1 hain, unka XOR 2 hai, aur teen kyaariyon ko badalkar use theek kiya ja sakta hai.

## Samasya samjho

- Ek move theek ek kyaari ko 1 se `k` phoolon se badalta hai.
- Ginti kyaari aur phool-ginti ki jodiyon ki hai.
- Doosra number sabse chhota pluck hai, kyaari nahi.

> **Note:** Jeetne wala move aisi position chhodta hai jiski values ka XOR 0 ho.

## Hal tak pahuncho

### Example 1: ghoom jaane wala move

k = 3 aur kyaariyan 4 aur 1 lo. Values 0 aur 1 hain, to total 1. Pehli kyaari ko value 1 chahiye, jo uski value 0 se badi hai. 3 phool todne par 1 phool bachta hai, value 1. Doosri kyaari ko value 0 chahiye aur wo 1 todti hai. To 2 moves, sabse chhota 1.

**Kyun ye example?** Isse dikhta hai ki kyaari badi value par bhi ja sakti hai, jo seedhe Nim me kabhi nahi hota.

### Brute force

Har size ki value saare moves se nikaalo, phir har pehla move try karo. Kaam phool guna k ke saath badhta hai, 10^9 ke size ke liye bahut slow.

### Optimal

Akeli kyaari theek k + 1 ke multiples par haari hoti hai, aur uski Grundy value a mod (k + 1) hai. Kai kyaariyan games ka jod hain, to values ka XOR lo. Value g wali kyaari ki nayi value t = g XOR total honi chahiye. t agar k se badi hai to koi move nahi. t agar g se chhoti hai to g - t todo. t agar g se badi hai to g + k + 1 - t todo, jiske liye kyaari me itne phool chahiye. Har kyaari se zyada se zyada ek move milta hai.

## Code likho

Input padho, `winningPlucks` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:marigold-beds-few-flowers-per-run]]

Time complexity O(n) hai aur extra space O(1) hai.

Aam galti: sirf value ghatane wale moves rakhna.

**Cap ke saath pile ghoom kar badi value par ja sakti hai.**
