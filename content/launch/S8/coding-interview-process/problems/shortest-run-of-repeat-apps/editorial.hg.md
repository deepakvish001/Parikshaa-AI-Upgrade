## Samasya

**Notifications ka sabse chhota hissa dhoondho jisme kam se kam `k` apps do ya zyada baar aayein.**

```text
Input           Output
7 2             4 4
2 5 2 8 8 5 5
```

Positions 4 se 7 me app 8 aur 5 dono do baar aate hain. Baaki acche hisse, jaise positions 1 se 5, lambe hain.

## Samasya samjho

- Hissa padosi notifications se banta hai; beech ki chhod nahi sakte.
- 5 baar aane wali app bhi ek hi noisy app hai.
- Output start aur length hai, apps nahi.

> **Note:** Interview me pehle poochho ki teen copies par "noisy" ka kya matlab hai, aur kuch na mile to kya print karna hai. Phir tez tareeke se pehle do loops wala seedha idea batao.

## Hal tak pahuncho

### Example 1: ek se zyada baar kaatna

4 1 2 2 4 4 lo aur k = 1. Pehla accha hissa position 4 par khatam hota hai: 4 1 2 2. 4 kaato: abhi bhi accha. 1 kaato: abhi bhi accha. Ab 2 2 bacha, length 2, position 3 se. Ek aur kaatoge to accha nahi rahega. Baad me 4 4 ki length bhi 2 hai, par wo baad me shuru hota hai, to haar jaata hai.

**Kyun ye example?** Isse dikhta hai ki right ke ek step ke baad left end kai baar chal sakta hai.

### Brute force

Har start se right me chalo jab tak `k` apps noisy na ho jaayein. 100000 notifications par ye karib 5 billion steps hai.

### Optimal

Lamba hissa kabhi koi noisy app nahi khota. Isliye right end badhne par best left end sirf aage jaata hai. Har app gino, aur rakho ki kitne apps ka count 2 ya zyada hai. Jab tak ye number `k` tak pahunche, hissa strictly chhota ho to save karo, phir sabse left wali notification hatao.

## Code likho

Input padho, `noisyStretch` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:shortest-run-of-repeat-apps-run]]

Time complexity O(n) hai aur extra space O(number of apps) hai.

Aam galti: har count change par noisy number badalna. Wo sirf 1 aur 2 ke beech badalta hai.

**Jab accha hissa badhne par bhi accha rahe, to dono ends ko aage khiskao.**
