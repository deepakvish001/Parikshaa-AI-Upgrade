## Samasya

**Kaunse train bills ki lagbhag copy test mein hai aur unhe jaana hoga, aur kitne test bills ki aisi copy thi?**

```text
Input   Output
1       2 1
4 3 2   2 3
10 1
248 3
251 3
400 2
245 4
250 3
255 3
90 1
```

248 aur 251 dono box 25 mein aate hain, 3 items ke saath, test bill 250 jaise, isliye train rows 0 aur 1 jaati hain.

## Samasya samjho

- Faisla box karta hai, doori nahi: 24 aur 25 paas hain par alag box mein.
- Saare columns ek hi test row mein milne chahiye.
- Dono ginti alag ho sakti hain: kai train copies ek hi test bill ki ho sakti hain.

> **Note:** Copies train se jaati hain, test se nahi, kyunki test dher waisa hi rehna chahiye jaise asli bill aate hain.

## Hal tak pahuncho

### Example 1: do bill aur ek test bill

Amount ka grid 10, items ka grid 1. Train (61, 2) aur (65, 2), test (58, 2). Box hain 6, 7 aur 6. Train row 0 jaati hai, train row 1 rehti hai, ek test row dekhi hui thi.

**Kyun ye example?** 61 aur 65 paas paas hain, phir bhi unmein se ek hi 58 ke box mein hai.

### Brute force

Har train row ko har test row se milao. 20,000 aur 5,000 rows par ye poori rows ki 100 million tulna hai.

### Optimal

Dono tables ko ek step mein box mein badlo. Unhe upar-neeche rakho aur `np.unique` ko `axis=0` aur `return_inverse=True` ke saath har alag row ko ek number dene do. Ab har row ek akela poora number hai, aur `np.isin` dono dishaon mein batata hai ki kaunse numbers doosri taraf hain.

## Code likho

Input padho, `clean_train` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O((n + m) · d · log(n + m)) hai aur extra space O((n + m) · d) hai.

Aam galti: `np.round` lagana. Wo theek aadhe ko even padosi mein bhejta hai, isliye 25 box 2 mein jaata hai par 35 box 4 mein. Aadha jod kar `np.floor` lene se niyam bana rehta hai, zero se neeche bhi.

**Pehle rows ko tulna ke layak banao, phir har row ko ek naam maan lo.**
