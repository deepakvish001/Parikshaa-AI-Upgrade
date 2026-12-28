## Samasya

**Notes ke gradient se queries, keys aur values ke gradients nikalo.**

```text
Input     Output
1         2.000000
2 2 1 1   0.000000
0         0.000000
1         0.000000
1         2.500000
3         0.500000
2
6
11
10
1
2
```

Barabar weights 0.5 ke blame 2 aur 6 hain, isliye scores ko -1 aur 1 milta hai, aur query ko -1 plus 3, yaani 2.

## Samasya samjho

- Band jagahon ka weight 0 hai, isliye unse koi blame nahi guzarta.
- Jis listener ko ek hi speaker ki ijaazat hai wo use hamesha weight 1 deta hai: blame sirf value ko milta hai.
- Teeno results ke shapes `Q`, `K` aur `V` jaise hain.

> **Note:** Aisa code test karna ho to ek number ko 0.00001 upar aur neeche karo, losses ka farq lo aur 0.00002 se divide karo. Ye gradient ke paas aana chahiye.

## Hal tak pahuncho

### Example 1: weights 0.25 aur 0.75

Lo `d = 1`, keys 1 aur 5, aur dono weights ke blame 8 aur 4. Weighted mean 0.25 · 8 + 0.75 · 4 = 5 hai. Scores ko 0.25 · 3 = 0.75 aur 0.75 · (-1) = -0.75 milta hai. Query ko 0.75 · 1 - 0.75 · 5 = -3.

**Kyun ye example?** Isse dikhta hai ki ek row ke scores ke blames ka jod 0 hota hai. Isliye keys barabar hoti to query ko kuch nahi milta.

### Brute force

Har weight har score par kaise badalta hai, iski table mein har listener ke liye `m` guna `m` entries hain: 700 by 700 par 343 million.

### Optimal

Peeche se chalo. `V` ko $A^\top G$ milta hai, aur weights ko $G V^\top$. Softmax ke liye har row se uska weighted mean ghatao aur weights se multiply karo; ye badi table ke khaas roop ka fayda leta hai, use banaye bina. Phir scores apna blame `K` ke zariye `Q` ko aur `Q` ke zariye `K` ko dete hain, dono `d` ke root se divide hokar. Weights nikalte waqt `exp` se pehle sabse bada allowed score ghatao aur silent rows ka total 1 maano.

## Code likho

Input padho, `share_blame` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n m (d + p)) hai aur extra space O(n m) hai.

Aam galti: Sirf weight guna (1 minus weight) lagana. Jo score badhta hai wo apni row ke baaki weights ko neeche bhi dhakelta hai.

**Peeche ka har kadam ek matrix product hai, aur softmax sirf "minus row ka weighted mean" jodta hai.**
