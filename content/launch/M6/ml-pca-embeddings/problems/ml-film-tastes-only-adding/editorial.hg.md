## Samasya

**Bina negative values wali do tables ko round dar round sudharo, taaki unka product ginti ki table ke paas aa jaaye.**

```text
Input         Output
1             0.324675
2 3 1 1 0.5   1.558442
4 2 0         0.779221
2 1 0         2.400000 1.200000 0.000000
1
1
1 1 1
```

Naya H hai 2.4, 1.2, 0. Teesri film kisi ne nahi dekhi, isliye uski entry turant 0 se guna ho jaati hai.

## Samasya samjho

- `V` mein members rows hain aur films columns.
- `eps` line ke neeche ki har entry mein judta hai, upar kabhi nahi.
- Error sirf ek baar, aakhri round ke baad naapa jaata hai.

> **Note:** Factor 1 se bada hai to product wahan abhi chhota hai, 1 se chhota hai to product zyada hai. Ekdum sahi fit par har factor 1 hota hai.

## Hal tak pahuncho

### Example 1: ek member, ek film

V = 6, W = 1, H = 2, eps = 0. H ko 6 / 2 = 3 se guna karo, wo 6 ban jaata hai. Ab W guna H 6 hai, isliye W ko 36 / 36 = 1 se guna karo, wo 1 hi rehta hai. Ek round ke baad error 0 hai.

**Kyun ye example?** Akele numbers mein har factor saaf dikhta hai: kitna chahiye, aur abhi kitna hai.

### Brute force

Members, films aur pasand par seedhe loops. 300 by 200 ki table, 8 pasand aur 60 rounds mein 100 million se zyada steps lagte hain, Python ke liye bahut dheema.

### Optimal

Har hisse ko ek array line mein likho. Line ke neeche pehle chhoti tables guna karo: `W.T @ W` aur `H @ H.T` sirf k by k hain, isliye loop ke andar bada product W H kabhi nahi banta. Positive numbers ka guna har entry ko 0 ya upar rakhta hai, isliye kuch kaatna nahi padta. Copy se inputs bache rehte hain.

## Code likho

Input padho, `split_tastes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(steps * m * n * k) hai aur extra space O(m n) hai.

Aam galti: Dono nayi tables purani tables se nikaalna. Doosre hisse ko abhi bana H lena hai, warna error ka girna pakka nahi rehta.

**Har entry ko (kitna chahiye) / (kitna hai) se guna karo, ek baar mein ek table, aur kuch negative ho hi nahi sakta.**
