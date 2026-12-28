## Samasya

**Har film ke scores ko aise khiskao ki unka average zero ho, phir naapo ki films ka har pair saath mein kaise badalta hai.**

```text
Input     Output
2         8.000000 4.000000
3 2       -2.000000 -2.000000
6 2       0.000000 -1.000000
8 3       2.000000 3.000000
10 7      4.000000 5.000000
1 3       5.000000 7.000000
40 0 75   40.000000 0.000000 75.000000
          0.000000 0.000000 0.000000
          0.000000 0.000000 0.000000
          0.000000 0.000000 0.000000
          0.000000 0.000000 0.000000
```

Film 1 ka average 8 aur film 2 ka 4 hai. Centred columns -2, 0, 2 aur -2, -1, 3 hain, jinke products ka jod 10 hai; uska aadha 5 hai.

## Samasya samjho

- Row ek member hai aur column ek film, isliye average column ke neeche chalta hai.
- Spread table ke diagonal par har film ka apna variance hota hai.
- Negative entry ka matlab hai ki ek film badhti hai to doosri ghatti hai.

> **Note:** Hum n - 1 se divide karte hain kyunki average inhi scores se nikla hai. Isliye sirf n - 1 farq azaad bachte hain.

## Hal tak pahuncho

### Example 1: do members aur do films

Scores 4, 10 aur 8, 2. Averages 6 aur 6 hain. Centred rows -2, 4 aur 2, -4 hain. Dono films ke products -8 aur -8 hain, isliye entry -16 / 1 = -16 hai. Variances 8 aur 32 hain.

**Kyun ye example?** Yahan dono films ka average barabar hai, phir bhi unka badlaav bahut alag hai.

### Brute force

Pair ki dono films aur saare members par loop chalao. 2000 members aur 12 films par ye Python mein ek ek karke 288,000 products hain.

### Optimal

`mean(axis=0)` har film ka ek average deta hai. Broadcasting use har row se ghatata hai aur naya float array banata hai, isliye whole numbers wala input waisa hi rehta hai. Ghumayi hui centred table aur centred table ke product mein saare pairs hote hain. `max(n - 1, 1)` se divide karo: ek member ho to products pehle se zero hain, aur division surakshit rehta hai.

## Code likho

Input padho, `around_average` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n d^2) hai aur extra space O(n d + d^2) hai.

Aam galti: `scores -= mean` likhna. Array mein whole numbers hain, isliye NumPy mana kar deta hai, aur caller ka data bhi kharab hota.

**Pehle average hatao, phir poochho ki kya saath mein badalta hai.**
