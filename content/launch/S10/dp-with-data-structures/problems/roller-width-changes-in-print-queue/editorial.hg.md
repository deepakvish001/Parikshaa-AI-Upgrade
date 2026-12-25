## Samasya

**Line ke order me orders chuno taaki roller width badalne ka kharcha dene ke baad sabse zyada paisa bache.**

```text
Input      Output
4 2 1      20
5 8 4 6
10 9 8 7
```

Orders 1, 3 aur 4 25 dete hain aur roller par 1 + 4 lagta hai, to 20 bachta hai.

## Samasya samjho

- `h[i]` chahiye width hai aur `w[i]` order `i` ki kamai.
- Cost sirf lagataar accepted orders ke beech lagti hai.
- Pehle accepted order ko set karne ka koi kharcha nahi.

> **Note:** Aakhri accepted order se current width tay hoti hai, to bas wahi yaad rakhna hai.

## Hal tak pahuncho

### Example 1: ek chakkar jo faayda nahi deta

Widths 5, 9, 5, kamai 30, 1, 30 aur dono taraf rate 10 lo. Teeno print karne par roller par 80 lagta hai aur -19 bachta hai. Beech wala order chhodo to 60 milta hai.

**Kyun ye example?** Isse dikhta hai ki sabse achhi choice kuch orders kood sakti hai.

### Brute force

best[i] w[i] plus sab purane j par 0 aur best[j] minus roller cost me se sabse bada hai. 10^5 orders par ye 5 billion pairs hain.

### Optimal

Agar h[j] zyada se zyada h[i] hai, to value best[j] + U·h[j] - U·h[i] hai. Agar h[j] bada hai, to best[j] - D·h[j] + D·h[i] hai. j wala hissa tabhi store ho sakta hai jab j process hota hai. Pehli side ko widths par prefix maximum tree sambhalta hai aur doosri ko suffix maximum tree.

## Code likho

Input padho, `bestEarning` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:roller-width-changes-in-print-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: dono directions ke liye ek hi rate lagana, ya bhool jaana ki order nayi chain shuru kar sakta hai.

**DP me absolute difference do ordered sides me toot jaata hai.**
