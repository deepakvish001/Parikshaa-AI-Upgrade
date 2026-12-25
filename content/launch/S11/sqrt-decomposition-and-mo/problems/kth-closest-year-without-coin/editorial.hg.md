## Samasya

**Har sawaal par bina coin wala k-th saal batao, pehle x se doori aur phir saal ke kram me.**

```text
Input     Output
9 4 7     2
3 4 4 6   2
3 4 2     4
1 5       7
3 4 1
2 4
2 4
3 4 1
3 9 3
```

Shuru ke gaps 1, 2, 5, 7, 8 aur 9 hain. Saal 4 aur saal 3 bhare hain, aur saal 5 doori 1 par gap hai. Agla gap saal 2 hai jo doori 2 par hai, to pehla jawab 2 hai.

## Samasya samjho

- Saal tabhi gap hai jab uske coins ki ginti 0 ho.
- Kram `x` se doori ka hai; barabar doori par chhota saal pehle.
- Poori deewar me gaps `k` se kam hon to jawab `-1` hai.

> **Note:** Sawaal badlaavon ke beech aate hain, to ek baar banayi gaps ki list turant purani ho jaati.

## Hal tak pahuncho

### Example 1: ek chhoti deewar jisme tie hai

m = 7 lo jisme sirf saal 3 aur 4 par coins hain, aur x = 4, k = 3 poocho. Gaps 1, 2, 5, 6, 7 hain. Doori 1 par saal 5 hai. Doori 2 par saal 2 aur 6 hain. To kram 5, 2, 6 se shuru hota hai, aur jawab 6 hai.

**Kyun ye example?** Dono taraf ek hi doori par gap hai, to tie ka niyam tay karta hai ki doosra kaun hai.

### Brute force

Har sawaal par `x` se ek-ek saal bahar chalo aur gaps gino. Ek sawaal m steps le sakta hai, to m = 50000 saalon par q = 40000 sawaal lagbhag ek billion steps hain.

### Optimal

Har saal ka ek flag rakho aur 224 saalon ke har block me gaps ki ginti. Block ki ginti tabhi badalti hai jab koi saal bhare se khali ya khali se bhara ho. Saal i tak ke gaps ginne ke liye pehle ke poore blocks jodo aur phir apne block ke andar ke flags. `x - d` se `x + d` ke beech ke gaps `d` ke saath sirf badhte hain, to `k` tak pahunchne wala sabse chhota `d` binary search se nikalo. Us doori ke strictly andar ke gaps gino. Agar `k` isse ek zyada hai aur `x - d` gap hai to jawab `x - d`, warna `x + d`. Ek sawaal lagbhag √m · log m ka hai.

## Code likho

Input padho, `closestGaps` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:kth-closest-year-without-coin-run]]

Time complexity O(q · √m · log m) hai aur extra space O(m) hai.

Aam galti: har coin par block ki ginti badalna, jabki sirf saal ka pehla aur aakhri coin gaps badalta hai.

**Jab badlaav bahut hon to sasta update aur square root wali ginti achha jodi hai.**
