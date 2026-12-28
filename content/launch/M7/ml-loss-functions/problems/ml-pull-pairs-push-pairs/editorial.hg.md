## Samasya

**Us loss ka slope theek karo jo ek pot ki photos ko paas kheenchta hai aur alag pots ko gap tak door dhakelta hai.**

```text
Input        Output
1            20.33333333
4 2 3 6.00   -2.00000000 -2.66666667
0.00 0.00    2.00000000 2.66666667
3.00 4.00    0.00000000 0.00000000
0.00 0.00    0.00000000 0.00000000
0.00 10.00
0 1 1
0 2 0
2 3 0
```

Beech wala pair doori 0 par hai, jisse toote program mein `nan` aata hai, aur aakhri pair gap ke baahar hai, jahan wo jhootha khinchav deta hai.

## Samasya samjho

- Loss shuru se sahi tha, isliye use dekhte rehne se galti kabhi nahi dikhti.
- Jin rows ka koi pair nahi, unka slope 0 rehta hai.
- Mean pairs par hai, photos par nahi.

> **Note:** Teen notes teen alag galtiyan hain, aur har ek doosri ko chhupati hai. Har ek ke liye chhota sa input unhe code dobara padhne se jaldi pakadta hai.

## Hal tak pahuncho

### Example 1: gap ke baahar ka pair

Gap 1, jagah 0 aur 3, alag pots. Kami gap - d = -2 hai. Loss use 0 par kaat deta hai. Toota slope pehli photo ke liye -2 · (-2) / 3 · (-3) = -4 hai, isliye ek step use daayein, doosri photo ki taraf le jaata hai.

**Kyun ye example?** Is pair ka loss 0 hai phir bhi photo hilti hai: slope aur loss ke na milne ka sabse saaf nishaan.

### Brute force

Pairs par loop chalao aur do rows mein jodo. Loop ko dobara aayi rows se dikkat nahi hoti, lekin har step par 40,000 pairs plain Python mein dheeme hain.

### Optimal

Kami ko ek baar `np.maximum(0, gap - d)` se nikaalo aur loss aur slope dono mein wahi lo. Alag pots ke liye rate $-2 \cdot \text{short} / d$ hai. Doori 0 ki jagah 1 rakho: wahan difference vector 0 hai, isliye slope 0 hi aata hai, jaisa maanga tha. Phir `np.add.at` aur `np.subtract.at` se jodo, jo har dohraav ginte hain.

## Code likho

Input padho, `pair_loss` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(m · dim) hai aur extra space O((n + m) · dim) hai.

Aam galti: Har doori mein chhota sa number jod dena. `nan` chala jaata hai, lekin saare losses aur slopes thode galat ho jaate hain.

**Loss sahi dikhe aur training na chale, to slope ko ek chhote case par jaancho.**
