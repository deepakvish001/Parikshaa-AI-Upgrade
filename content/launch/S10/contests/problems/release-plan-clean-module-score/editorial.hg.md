## Samasya

**Commits ko zyada se zyada `k` ke releases me kaato taaki clean modules minus `p` har release ka sabse bada ho.**

```text
Input       Output
5 3 1       3
1 2 1 3 2
```

Plan `1 2 | 1 3 2` me 5 clean modules aur 2 releases hain, to 5 - 2 = 3.

## Samasya samjho

- Release kram me lagataar commits hai.
- Module tabhi gina jaata hai jab us run me theek ek baar aaye.
- Jawab negative ho sakta hai.

> **Note:** Wahi module kai releases me point kama sakta hai.

## Hal tak pahuncho

### Example 1: ek module teen baar

Commits `7 7 7` lo. Teesre ke baad release cut 0, 1 ya 2 se shuru ho sakta hai. Usme 7 teen, do ya ek baar hai, to sirf cut 2 module ko ginta hai. Cut 1 se point doosre use par hi hat chuka tha.

**Kyun ye example?** Isse dikhta hai ki har naya use sirf cuts ke do ranges badalta hai.

### Brute force

Har end i ke liye k commits tak peeche chalo aur gino. Ye O(n · k) hai, karib 800 million steps.

### Optimal

dp[i] pehle i commits ka best score hai, to dp[i] = j par max dp[j] + clean(j, i) - p. dp[j] + clean(j, i) ko j par segment tree me rakho. Commit i aaye aur uska module pichli baar r par aur usse pehle q par tha, to r se i-1 wale cuts ab module ek baar dekhte hain, 1 jodo. q se r-1 wale cuts ab do baar dekhte hain, 1 ghatao. Usse pehle wale cuts pehle hi do ya zyada dekh chuke the. Aakhri k cuts par maximum lo, p ghatao, aur dp[i] ko position i par daalo.

## Code likho

Input padho, `bestScore` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:release-plan-clean-module-scor-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: r se pehle ke saare cuts se ghatana. Tab teesra use wahi module do baar hata dega.

**Right end badhao, aur sirf wahi cut points update karo jinki value badalti hai.**
