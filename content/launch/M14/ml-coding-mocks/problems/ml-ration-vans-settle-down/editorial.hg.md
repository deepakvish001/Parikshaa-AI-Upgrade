## Samasya

**Chunne aur hilne ke rounds tab tak chalao jab tak koi ghar van na badle ya limit aa jaaye, aur chunaav, jagah, rounds aur spread batao.**

```text
Input      Output
1          2 5.600000
5 2 2 10   0 0 1 1 1
0 0        0.000000 1.000000
0 2        6.000000 1.000000
4 0
4 2
10 1
0 0
1 0
```

Round 1 gharon ko do aur teen mein baant deta hai, vans (0, 1) aur (6, 1) par jaati hain, aur round 2 kuch nahi badalta. Spread 28 / 5 = 5.6 hai.

## Samasya samjho

- Jis round mein koi nahi badalta, wo bhi gina jaata hai.
- Khaali van apni jagah rehti hai aur baad mein ghar jeet sakti hai.
- Spread aakhri jagah ka hai, subah ki jagah ka nahi.

> **Note:** Spread ek round se agle round mein kabhi badh nahi sakta, likhte waqt ye achhi jaanch hai.

## Hal tak pahuncho

### Example 1: sadak par teen ghar

Ghar 0, 4 aur 6 par, vans 0 aur 2 par. Round 1: ghar 0 van 0 chunta hai, baaki van 1. Vans 0 aur 5 par jaati hain. Round 2: wahi chunaav, isliye ruko. 2 rounds ke baad spread (0 + 1 + 1) / 3 = 0.666667 hai.

**Kyun ye example?** Yahan ek hi baar hilna kaafi hai, isliye dikhta hai ki doosra round sirf pakka karta hai.

### Brute force

Gharon, vans aur numbers par teen nested loops. 30,000 ghar, 12 vans, 3 numbers aur 60 rounds par ye 65 million chhote steps hain, seedhe Python ke liye bahut zyada.

### Optimal

Shapes `(n, 1, d)` aur `(1, k, d)` ko ghatao to saare farq ek saath milte hain, square karo, aur aakhri axis par jodo: `n` rows aur `k` columns ki table. Row ki sabse chhoti value se chhote margin ke andar wali pehli van hi chunaav hai. Chunaav ginne se har van ke ghar milte hain, aur har number ko weight banakar ginne se jod milte hain. Sirf un vans ko divide karo jinke paas ghar hain.

## Code likho

Input padho, `settle_vans` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(limit n k d) hai aur extra space O(n k d) hai.

Aam galti: Khaali van ke liye 0 se divide karna. Jagah `nan` ban jaati hai, ya point 0, aur baad ka har round bigad jaata hai.

**Chuno, milao, hilao; aur khaali van ka faisla loop likhne se pehle karo.**
