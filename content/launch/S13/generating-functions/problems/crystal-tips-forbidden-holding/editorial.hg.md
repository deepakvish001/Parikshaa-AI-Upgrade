## Samasya

**n nodes aur k leaves wale ordered trees gino jinme kisi node ke theek r bachche na hon.**

```text
Input   Output
2       2
5 3 3   5
6 4 1
```

5 atoms aur 3 tips ho to do atoms milkar 4 atoms pakadte hain. 3 + 1 mana hai, to sirf 2 + 2 bachta hai, 2 roop me.

## Samasya samjho

- `n` me seed bhi gina jaata hai.
- `k` tips ki theek ginti hai, seema nahi.
- `r`, n se bada ho sakta hai; tab kuch mana nahi.

> **Note:** Left se right ka kram maayne rakhta hai, ugne ka samay nahi.

## Hal tak pahuncho

### Example 1: 4 atoms, 2 tips, r = 2

Do holders 3 atoms baantte hain, to wo 1 aur 2 pakadte hain. 2 pakadna mana hai, to jawab 0 hai. Formula me: bina niyam 2 tareeke, minus 2 · 1 tareeke jinme ek atom theek 2 pakadta hai, yaani 0.

**Kyun ye example?** Ye sabse chhota case hai jahan signed sum sab kuch hata deta hai.

### Brute force

Crystals ki lines ke liye atoms aur tips ki har ginti ki table banao. Ye kuch dozen atoms par hi ruk jaata hai.

### Optimal

Chalne ke kram me har atom ka pakadne wala number likho. Inka sum n - 1 hai, aur aisi kisi bhi line ke n ghumaav me se theek ek crystal hai. To lines gino aur n se bhaag do. Zeros ki k jagah chuno. Baaki n - k numbers me se j ko r maano, sign (-1)^j ke saath; bache u numbers kam se kam 1 hain, aur C(extra + u - 1, u - 1) unhe ginta hai. Factorials ki ek table se har step constant hai.

## Code likho

Input padho, `countCrystals` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:crystal-tips-forbidden-holding-run]]

Time complexity O(N + sum of n) hai aur extra space O(N), N is the largest n hai.

Aam galti: u = 0 bhool jaana. Tab saare holders theek r pakadte hain, aur sum baithe to term 1 hai.

**Line ko ghumane se trees ki mushkil equation lines ki simple ginti ban jaati hai.**
