## Samasya

**Har change ke baad saare explorers ko bina jhagde wale pairs me baanto, sabse kam rope kharche par.**

```text
Input              Output
6 4                110
40 10 25 5 60 30   100
1 5                115
5 1                115
2 4
3 6
```

Sorted pairs 100 ke hain. Agar 40 aur 60 jhagadte hain, to unka pair 25, 30 wale pair se gap 40 − 30 = 10 par judta hai. Agar 5 aur 10 jhagadte hain, to judna 25 − 10 = 15 ka hai.

## Samasya samjho

- Sirf sorted pair ke andar ka jhagda nuksaan karta hai.
- Theek pair bhi pados ki madad me lag sakta hai.
- `-1` sirf `n = 2` par possible hai.

> **Note:** Har explorer ka ek waqt me zyada se zyada ek jhagda hai. Proof ko ye chahiye.

## Hal tak pahuncho

### Example 1: do pairs ke liye ek gap

Depths 1, 1, 11, 11, 20, 20, 32, 32 lo. Pairs ke beech ke gaps 10, 9 aur 12 hain. Agar pehle do pairs toote hain, to gap 10 dono ko theek karta hai. Paas wala gap 9 sirf doosre ko theek karta.

**Kyun ye example?** Ek pair ke liye sabse sasta gap poori line ke liye galat ho sakta hai.

### Brute force

Saari pairings try karna sirf karib ek darjan explorers ke liye possible hai.

### Optimal

Maano `t` ek toota sorted pair hai. Uske logon ko bahar partners chahiye, to `t` se pehle ya baad ke gap ko koi rope paar karti hai. Pairs ke beech ke gap par ropes ki ginti even hai, to do hain, aur isse gap ek baar judta hai. Isliye kharcha kam se kam base plus aise gaps ka jod hai jo har toote pair ko chhute hain. Aise gaps kaafi bhi hain. Lambi chain me beech ka gap chhod do, to groups 4 ya 6 logon ke hain. Chaar sorted logon me `0-2, 1-3` ya `0-3, 1-2` hamesha allowed hai, aur chhe me bhi aisa hi hota hai. Ab ek tukde ko sirf chaar numbers chahiye: usse pehle ka gap liya hai kya, uska aakhri gap liya hai kya. Segment tree har change ke baad unhe jodta hai.

## Code likho

Input padho, `ropeBills` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:rope-partners-deep-well-run]]

Time complexity O(n log n + q log n) hai aur extra space O(n) hai.

Aam galti: chaar logon ke groups par ruk jaana.

**Dikhao ki dikkat local rehti hai, to badi matching ek line ban jaati hai.**
