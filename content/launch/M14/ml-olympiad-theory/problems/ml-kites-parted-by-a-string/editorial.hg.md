## Samasya

**Gino ki g fixed points se guzarne wala flat cut n points ki kitni labelings bana sakta hai, aur kitne points tak share kam se kam q rehta hai.**

```text
Input       Output
2           2.079441542 1.000000000 6
3 2 0 0.5   2.302585093 0.312500000 4
5 2 1 0.5
```

Ek khambe ke chaaron or poore chakkar mein dor 5 patangon mein se har ek se do baar milti hai, aur har mulaqat parting badalti hai, isliye 10 partings hain.

## Samasya samjho

- Sirf free directions F = d + 1 - g matter karti hain.
- F patangon tak har parting ban sakti hai, isliye share 1 hai.
- Ek aur patang se share kabhi badhta nahi, isliye aakhri achhi ginti saaf tay hai.

> **Note:** Yahi perceptron ki capacity hai: har free parameter par lagbhag do examples. Isse neeche random labeling aksar ratti ja sakti hai, isse upar shayad hi kabhi, isliye tab achha fit kuch matlab rakhne lagta hai.

## Hal tak pahuncho

### Example 1: ek line

Bina khambe ki line par F = 2. n = 1, 2, 3, 4 par 2, 4, 6, 8 partings hain, aur shares 1, 1, 0.75, 0.5. q = 0.5 par jawab 4 = 2F hai.

**Kyun ye example?** Line par ye seedha dikhta hai: cut ki n + 1 jagah, do rang, aur dono ek-rangi partings do baar milti hain: 2(n + 1) - 2 = 2n.

### Brute force

Neeche ke rule se C(n, F) ki table lambe poore numbers mein bharo. Das lakh patang aur 100,000 directions iski pahunch se bahut door hain.

### Optimal

Ek patang jodo. Har purani parting rehti hai, aur wo do mein tab bat-ti hai jab use banane wala koi cut nayi patang ko chhoo bhi sake; aise cuts ka ek khamba zyada hai. Isliye C(n + 1, F) = C(n, F) + C(n, F - 1), aur C(1, F) = 2. Isse F se chhote k ke binomials (n - 1, k) ke sum ka dugna milta hai. 2^n se divide karo to ye n - 1 tosses mein zyada se zyada F - 1 heads ka chance hai. Sabse bade term se padosi ratios ke saath jodo, F beech ke paar ho to doosri tail lo, aur n par binary search karo.

## Code likho

Input padho, `count_partings` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(d log d) hai aur extra space O(d) hai.

Aam galti: Bhool jaana ki pehli patang ek toss kha jaati hai: n - 1 ki jagah n lo to aadhe wala point 2F se hat jaata hai.

**Har fixed point ek direction kha jaata hai, aur har direction par do points par yaaddasht khatam hoti hai.**
