## Samasya

**Naye transfers ko aise kram mein rakho ki kam milne wale kharab transfers pehle aayein, jab columns bahut bade numbers se bhare hain.**

```text
Input                          Output
1                              -0.380789 0.224969 -0.298336 0.184000 -0.035513 0.430901 -0.053330 0.632673 -0.032079 0.497815 -0.074119 0.281324
5 1 4 40 12 8 3
-517 -554 39.24 -224 0
-129 12.15 52.53 41.49 0
20.48 34.92 60.69 27.49 0
-317 -507 53.90 -291 0
28.26 45.23 4.52 -457 1
32.38 -346 44.43 45.88 0
-127726 -385 54.88 -5.86 0
16.01 -44415789 394 -46.70 0
-4361 -502 31118 36.50 0
-1262 -1622 57.25 24.69 0
9.76 -154 7.76 -201 1
-617 -503 261 -117 0
30.29 -69.77 7.85 -1932 1
-4642 -4433 55882 29.69 0
-74.97 -2686 6546 -69.04 0
-425 47.15 4866 21.12 1
-358 -95.04 242 -1221 0
44.35 -18.46 351 45.18 0
-23.47 -13.24 15.09 27.89 0
-332 -312 309 -12.18 0
34.68 -235 1112 -189 0
-315 -1411 12.87 -734 1
36.49 -302 299 -539 0
-101 -2687 605 -279 0
19.94 -6576 316 -256 0
2.22 -89.58 135 -278 0
25.97 -171 976 -420 0
-10222 -1182 1499 -10497 1
-21.02 -904 84.44 -641 0
-374 28.21 4430 -3036 1
-224 -7907 1967 -1087 0
18.60 -1936 331 34.68 0
-780 -111 417 -6.62 0
-779 -49.45 4.06 -447 1
30.06 -218 735 -35.15 0
-53.64 -1211 152 -76.11 0
-77.43 -742 157 1.68 0
-512 -184 60.63 46.54 0
-1497 -951 564 -97.01 0
-4.97 -7622 110 -1859 0
28.85 -260 65.86 41.85
21.62 -64.93 2311 -358
32.25 -21.63 170 48.90
-3790 -294 747 -949
-1014 -100 3401 43.55
-606 -57.90 1613 -1283
-7667 -132 78.96 -49.53
-160 36.01 2773 -4468
-2040 -1629 273 -722
-1607 -67.26 4.48 15.08
-6898 -2426 48.81 23.43
-330 -464 3.67 21.35
```

Kharab aur theek naye transfer ke 27 pairs mein se kam se kam das mein nau hisse sahi kram mein hain.

## Samasya samjho

- Sirf scores ka kram jaancha jaata hai, isliye unka chance hona zaroori nahi.
- Kharab transfers kam hain: sabko theek kehna 100 mein 95 baar sahi hota, par yahan bekaar hai.
- Column apne size se, apne dono siron se, ya bilkul nahi bolta.

> **Note:** Kharab rows aur kam ho jaayein to bhi AUC nahi badalta, isliye achhe kram ke liye classes ko weight dena zaroori nahi.

## Hal tak pahuncho

### Example 1: ek bade number wala column

Values 2, 3, 5, 8 aur 90000 lo. Inka mean lagbhag 18004 hai aur uske saamne paanch mein se chaar ek jaise dikhte hain. Centred ranks mein wo -0.4, -0.2, 0, 0.2 aur 0.4 hain, barabar doori par. Squares 0.16, 0.04, 0, 0.04 aur 0.16 dono siron par bade hain, isliye square par positive weight 2 aur 90000 ko shak wala aur 5 ko theek kehta hai.

**Kyun ye example?** Isme dono kaam ek saath dikhte hain: rank bade number ko kaabu karta hai aur square dono sire pakadta hai.

### Brute force

Har column ko barabar ginti ke aath hisson mein kaato aur jodo ki har hissa kharab row ke liye kitna bolta hai. Ye columns ko alag alag dekhta hai aur bar tak bhi pahunchta hai.

### Optimal

Har purane column ko ek baar sort karo. Kisi bhi value ka rank, purani ho ya nayi, us seedhi mein uski jagah hai; barabar values apni jagahon ka beech leti hain. Ranks ko beech se naapo, unke squares ko aur features ki tarah jodo, sabko scale karo aur penalty wala ek chhota least-squares system solve karo. Bekaar columns ko chhote weights milte hain, aur fit saare columns ko ek saath istemaal karta hai.

## Code likho

Input padho, `suspicion` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O((n + m) d log n + n d^2 + d^3) hai aur extra space O((n + m) d) hai.

Aam galti: Log lekar wahin ruk jaana. Usse bade numbers kaabu mein aate hain, par seedha weight phir bhi nahi keh sakta ki dono sire kharab hain.

**Jab size jhooth bole to jagah par bharosa karo, aur dono sire dekho.**
