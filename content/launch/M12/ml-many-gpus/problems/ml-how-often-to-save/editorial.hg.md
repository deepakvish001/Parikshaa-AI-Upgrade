## Samasya

**Do saves ke beech ka wo kaam dhoondho jisse har hour kaam ka expected time sabse kam ho, aur diye gaye job ke liye barabar pieces ki sabse achhi whole ginti.**

```text
Input        Output
2            9.344744239 1.279047420 11 127.913792017
100 50 1 2   7.663663364 2.026533544 5 81.090158838
40 20 2 5
```

Job 1 mein slowdown ki dhalaan 9.34 hours par zero hai; 100 / 9.34 = 10.7 hai, aur 11 pieces 10 se saste padte hain.

## Samasya samjho

- Save ke dauran failure ho to bhi piece jaata hai.
- Gap `work` ya `restart` par depend nahi karta.
- Har piece ka ek save hai, isliye `n` pieces `n` saves ka kharch dete hain.

> **Note:** Mashhoor rule √(2 · save · fail) job 1 ke liye 10 deta hai. Save failure time ke saamne chhota ho to ye paas hai, warna kharab.

## Hal tak pahuncho

### Example 1: save 6, fail 10

c = 0.6 ke saath $1 - y = e^{-y - 0.6}$ chahiye. y = 0.7 par dono taraf 0.3 aur 0.273 hain; 0.8 par 0.2 aur 0.247. Root lagbhag 0.74 hai, isliye gap 7.4 hours. Root wala rule 11 deta hai, dedh guna lamba.

**Kyun ye example?** Yahan ek save failure time ke aadhe se zyada leta hai, isliye chhota rule toot jaata hai.

### Brute force

Baareek grid par bahut saare gaps aazmao. Chhah sahi digits ke liye har job par ek million gaps lagenge.

### Optimal

s hours ka piece $e^{-s/\text{fail}}$ chance se bachta hai. Average $e^{s/\text{fail}} - 1$ failures pehle aate hain, aur chalne ka time aur restarts milkar $E = (\text{fail} + \text{restart})(e^{s/\text{fail}} - 1)$ dete hain. Pehla factor sabse achhe gap ko nahi hilaata. E/x ki dhalaan zero rakhne par $1 - y = e^{-y - c}$ bachta hai. Ise saare jobs ke liye ek saath solve karo. `n` pieces ke kharch mein ek hi ghaati hai, isliye work / gap ke aas paas ke do whole numbers compare karo.

## Code likho

Input padho, `plan_saves` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q) hai aur extra space O(q) hai.

Aam galti: work / gap ko nearest whole number tak round karna. Dono kharch beech se pehle hi cross karte hain.

**Itni baar save karo ki ek aur hour ka risk utna hi mehnga ho jitna ek aur save.**
