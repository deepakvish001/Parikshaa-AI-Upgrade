## Samasya

**Model ki accuracy ko us guard se milao jo kabhi nahi dekhta, aur saare kinds ke hit rates ke mean se bhi.**

```text
Input                 Output
1                     0.800000 0 0.700000 0.500000
10
0 0 0 0 0 0 0 1 1 2
0 0 0 0 0 0 0 0 1 0
```

Model 10 mein 8 baar sahi hai aur aalsi guard 7 baar. Hit rates 1, 0.5 aur 0 hain, isliye balanced accuracy sirf 0.5 hai.

## Samasya samjho

- Accuracy har transfer ko ek baar ginti hai, isliye aam kind ki awaaz tez hoti hai.
- Balanced accuracy har kind ko ek baar ginti hai, chahe wo kitna bhi kam aaye.
- Aalsi guard ka hit rate apne kind ke liye 1 hai aur baaki sab ke liye 0.

> **Note:** 2 kinds hon to aalsi guard ki balanced accuracy hamesha 0.5 hoti hai. 4 kinds hon to 0.25. Model ke liye yahi sahi zero line hai.

## Hal tak pahuncho

### Example 1: bees transfers

18 sahi hain aur 2 fraud. Model 15 sahi wale aur dono fraud theek pehchanta hai. Uski accuracy 17/20 hai, yaani 0.85. Aalsi guard ki 18/20 hai, yaani 0.9. Model ke hit rates 15/18 aur 2/2 hain, isliye uski balanced accuracy lagbhag 0.917 hai, guard ki 0.5.

**Kyun ye example?** Accuracy mein guard jeet jaata hai, jabki kaam ka model hi hai.

### Brute force

Har kind ke liye saare transfers par chalo aur gino. 1,000 kinds aur 50,000 transfers par ye 50 million steps hain.

### Optimal

`np.unique` ki ek call se kinds, unke size aur kinds ki list mein har transfer ki jagah mil jaati hai. Pehla sabse bada size aalsi guard ka hai. Phir sahi guesses ki jagahon par `np.bincount` saare kinds ke hits ek saath deta hai. Hits ko sizes se divide karo aur mean lo.

## Code likho

Input padho, `lazy_gap` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: Un kinds ko bhi mean mein lena jo sirf guesses mein hain. Unka koi transfer nahi, isliye unka hit rate bhi nahi.

**Accuracy ki tareef se pehle poochho ki lazy guess ka score kitna hota.**
