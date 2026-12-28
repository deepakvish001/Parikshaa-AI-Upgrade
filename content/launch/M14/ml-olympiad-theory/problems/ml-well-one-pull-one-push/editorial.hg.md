## Samasya

**Ek parabola plus ek kone ka interval par exact sabse neecha point nikalo, ek saath bahut saare konon ke liye.**

```text
Input        Output
1            6.000000000 60.000000
2 3          5.500000000 50.500000
0 10         6.000000000 36.000000
1 1
8 4 0 10
5.5 4 0 10
4 -8 0 6
```

0 aur 10 ke do ghar 50 + 2(x - 5)^2 dete hain. 4 ka khinchav balance ko 4 / (2 * 2) = 1 se hilata hai, 5 se 6 par, jo 8 wale mandir ke baayein hi hai.

## Samasya samjho

- Gharon se sirf kul weight W, weighted mean m aur m ki cost chahiye.
- Negative `lam` kone ko ulta kar deta hai, isliye cost mein do gaddhe ho sakte hain.
- W = 0 ho to sirf kona bachta hai aur jawab koi end ya kona hai.

> **Note:** Positive `lam` par yahi lasso ke peeche ka soft threshold hai; weight ka zero par chipakna matlab kuen ka mandir par chipakna.

## Hal tak pahuncho

### Example 1: ek ghar aur ek dhakka

Ghar 0 par weight 1, mandir 1 par, lam -4, interval -1 se 6. Baayan gaddha: 0 - 2 = -2, kat kar -1: cost 1 - 8 = -7. Daayan gaddha: 0 + 2 = 2: cost 4 - 4 = 0. Jawab -1 hai.

**Kyun ye example?** Katne ke baad bhi baayan gaddha jeetta hai; interval 0 se hota to uski cost sirf -4 hoti, isliye costs katne ke baad hi compare hoti hain.

### Brute force

Har taraf ko teen hisson mein baant kar dhoondo aur har baar saare ghar jodo. 30,000 gharon aur 8,000 offers par ye bahut zyada kaam hai.

### Optimal

Mean ke aas paas kholne se saabit hota hai ki gharon ki cost R + W(x - m)^2 hai. c ke baayein slope 2W(x - m) - lam hai, isliye neecha point m + lam / 2W hai; daayein m - lam / 2W. Har taraf convex parabola hai, isliye us point ko apne tukde mein laana exact hai. In dono, kone aur ends mein sabse achha hi jawab hai.

## Code likho

Input padho, `best_spots` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n + q) hai aur extra space O(q) hai.

Aam galti: Khuli sadak par behtar side chun lena aur interval baad mein lagana.

**Kone par kaato, har smooth tukda exact solve karo, aur compare sirf ant mein karo.**
