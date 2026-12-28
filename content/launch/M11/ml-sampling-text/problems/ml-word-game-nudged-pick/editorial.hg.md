## Samasya

**Saare nudges jodne aur banned words hatane ke baad sabse zyada score wala word bolo.**

```text
Input                  Output
2                      1 2.500000
4                      2 0.750000
2.00 1.50 3.00 -1.00
1 1 1.00
1 2
3
0.50 0.25 0.75
0
0
```

Word 2 ka score sabse zyada hai par wo banned hai. Nudge word 1 ko 1.5 se 2.5 par le jaata hai, jo word 0 ke 2 se zyada hai.

## Samasya samjho

- Ek word ka naam kai nudges mein aa sakta hai, aur har ek gina jaata hai.
- Ban pakka hai: koi score ya nudge use nahi hata sakta.
- `-1` tabhi jawab hai jab koi word na bache.

> **Note:** Chat programs mein bhi yahi do auzaar milte hain. Chhota bias kisi word ko thoda zyada ya kam mumkin banata hai, aur ban use poora hata deta hai.

## Hal tak pahuncho

### Example 1: teen words

Scores 1, 2, -1. Word 0 ko 0.75 ka nudge milta hai aur phir se 0.75 ka, to uska score 2.5 hai. Word 1 2 par rehta hai. Word 2 ko 5 milta hai aur wo 4 ho jaata hai, par wo banned hai. Pick word 0 hai, score 2.5.

**Kyun ye example?** Isme ek dohraya hua nudge hai aur ek banned word jo warna jeet jaata.

### Brute force

Har word ke liye saare bans aur saare nudges mein use dhoondo. 30,000 words aur 30,000 nudges par ye 900 million steps hain, Python mein bahut dheema.

### Optimal

Scores ki copy banao, taaki bulane wale ka array waisa hi rahe. Nudges `np.add.at` se jodo, jo har jodi ko jodta hai, dohraye words bhi. Banned jagahon par minus infinity rakho: wo har asli score se haarta hai. `np.argmax` maximum ki pehli jagah deta hai, yaani sabse chhota word number. Agar wo maximum minus infinity hai, to har word banned tha.

## Code likho

Input padho, `nudged_pick` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n + c + b) hai aur extra space O(n) hai.

Aam galti: `now[ids] += values` likhna. NumPy pehle saari purani values padhta hai aur phir likhta hai, isliye teen baar aaye word ka ek hi nudge bachta hai. Banned score ko 0 karna doosra jaal hai: 0 har negative score ko hara deta hai.

**Nudges judte hain, ban minus infinity hai, aur uske baad hi pick hoti hai.**
