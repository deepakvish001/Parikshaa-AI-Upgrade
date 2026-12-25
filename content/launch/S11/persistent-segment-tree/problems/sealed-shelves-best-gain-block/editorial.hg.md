## Samasya

**Har sawaal ke liye saal Y me l..r ke andar khuli shelves ke block ka sabse bada sum batao.**

```text
Input                           Output
6 7                             10
5 -2 4 -9 7 3                   7
1990 2000 1995 2010 1985 2020   5
1 6 2020                        7
1 6 2010                        -9
1 3 1995                        NONE
1 3 2000                        7
4 4 2010
4 4 2000
2 6 1990
```

2010 me sirf shelf 6 sealed hai, to block 3 tak nahi pahunch sakta aur best 7 hai.

## Samasya samjho

- Block lagataar hota hai aur uski har shelf khuli hoti hai.
- Wo khaali nahi ho sakta.
- Sawaalon ke saal alag hote hain aur ek doosre se jude nahi.

> **Note:** Sealed shelf ko koodna mana hai, to wo deewar hai, zero nahi.

## Hal tak pahuncho

### Example 1: beech me deewar

Kamai 4, 6, -20, 8 aur khulne ke saal 1, 3, 1, 1 lo. Saal 2 me shelf 2 sealed hai, to vikalp 4, -20, 8 aur -20 + 8 hain, aur 8 jeetta hai. Saal 3 me block 4 + 6 se 10 milta hai.

**Kyun ye example?** Ek shelf khulne se badal jaata hai ki kaun se blocks maujood hain.

### Brute force

Har sawaal par range scan karo. Ye 450 million tak shelves dekhna hai.

### Optimal

Segment tree node total, left sire ka best block, right sire ka best aur kahin bhi best rakhta hai. Do padosi constant time me judte hain: dono ka best, ya left ka suffix plus right ka prefix. Sealed shelf ki chaaron values minus infinity hain, to koi block use nahi le sakta. Shelves ko khulne ke saal se sort karo aur path copying se ek-ek kholo. Saal Y ka version binary search se milta hai. l..r ke nodes left se right jodo. Best ab bhi minus infinity ho to NONE print karo.

## Code likho

Input padho, `bestBlock` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:sealed-shelves-best-gain-block-run]]

Time complexity O((n + q) log n) hai aur extra space O(n log n) hai.

Aam galti: sealed shelf ko value 0 dena.

**Jo bhi summary do padosiyon ko jod sake, wo persistent tree me reh sakti hai.**
