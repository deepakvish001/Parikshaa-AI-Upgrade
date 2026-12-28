## Samasya

**Rotary model ke har pair ko har text ke liye apne factor se dheema karo, aur naapo ki scores kitne hile.**

```text
Input                 Output
1                     1.000000 2.934359
1 1 2 4 100 100 1 8   0.755669
400
0 1 0 1 0
2 1 0 1 0
30 1 0 1 0
```

Tez pair waisa hi rehta hai, factor 1; dheeme ko 2.934 milta hai. Scores sirf dheeme pair se hilte hain, aur 30 tokens door wali key sabse zyada hilti hai, 0.756 se.

## Samasya samjho

- `factors` mein har text ki ek row aur har pair ka ek column hai, yaani `(B, d/2)`.
- Factor 1 ka matlab pair ko chheda nahi gaya.
- `change` absolute farq dekhta hai, isliye girna bhi badhne jitna hi gina jaata hai.

> **Note:** Saare pairs ko barabar dheema karo to bhi angles jaani hui range mein rehte hain, par tab tez pair ek token se agle tak kam ghumta hai, aur model padosiyon mein gadbada jaata hai.

## Hal tak pahuncho

### Example 1: teen pairs, stretch 4

Limits 1 aur 16. 20, 4 aur 0.5 chakkar wale pairs ke hisse 1, 0.5 aur 0 hain: guna ke hisaab se 4, 1 aur 16 ke theek beech mein hai. Unke factors 1, 2 aur 4 hain.

**Kyun ye example?** Isme har tarah ka ek pair hai, aur beech wala dikhata hai ki logarithm kyun lagta hai.

### Brute force

Har text, query, key aur pair ko loop mein sin aur cos se nikaalo. 1,000 queries aur 850 keys par ye seedhe Python mein bahut dheema hai.

### Optimal

Hissa sirf pair par aur stretch sirf text par tika hai, isliye `s[:, None] ** (1 - t)` saare factors de deta hai. Positions `(B, n, 1)` ko speeds `(B, 1, d/2)` se guna karo to angles milte hain. Queries aur keys ghumao, matrices guna karo, yahi purani speeds se karo, ghatao, aur keys par sabse badi absolute value lo.

## Code likho

Input padho, `stretch_ruler` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(B nq nk d) hai aur extra space O(B nq nk) hai.

Aam galti: Poore batch ke liye ek hi stretch lena, ya chhote text ke liye 1 se kam stretch lena. Chhote texts bilkul pehle jaise padhe jaane chahiye.

**Sirf wahi kheencho jo training mein dekhe angles se aage nikal jaata, aur scale ke baareek nishaan waise hi rehne do.**
