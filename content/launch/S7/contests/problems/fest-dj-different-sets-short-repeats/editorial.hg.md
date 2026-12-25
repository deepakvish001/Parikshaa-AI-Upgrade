## Samasya

**`s` ke letters kaat kar milne wali alag strings gino, jinme koi letter lagataar `k` baar se zyada na aaye.**

```text
Input   Output
4 1     7
abab
```

`k = 1` me padosi alag hone chahiye. `abab` se a, b, ab, ba, aba, bab aur abab banti hain, kul saat.

## Samasya samjho

- Rakhe hue gaanon ka order kabhi nahi badalta.
- Do tareekon se same string bane to ek baar ginti hai.
- Limit nayi list par hai, `s` par nahi.

> **Note:** Limit 1 ka matlab koi do same padosi nahi.

## Hal tak pahuncho

### Example 1: ek hi letter baar-baar

`aaa` lo aur `k = 2`. Pehla a: ek list, a. Doosra a: run 1 group me ab bhi sirf a, aur run 2 me aa. Teesra a: run 1 phir a, run 2 phir aa. Total 2 hi rehta hai.

**Kyun ye example?** Isse dikhta hai ki group ko replace karte hain, usme jodte nahi.

### Brute force

Saari alag lists set me rakho aur gaana-dar-gaana badhao. Set har gaane par double ho sakta hai, 100000 gaanon ke liye namumkin.

### Optimal

`ends[c][r]` un alag lists ki ginti hai jo `c` ki theek `r` copies par khatam hoti hain. `c` aane par har wo list jo `c` par khatam nahi, aur khaali list, run 1 wali list deti hai. Run `r-1` wali list run `r` deti hai. Inme row ki saari purani lists aa jaati hain, to row nayi values se badal jaati hai: khiskao aur naya pehla number aage rakho. Har row aur sab rows ka sum rakho.

## Code likho

Input padho, `countSets` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:fest-dj-different-sets-short-r-run]]

Time complexity O(n · k) hai aur extra space O(26 · k) hai.

Aam galti: nayi lists ko puraniyon me jodna. Tab same string har tareeke ke liye dobara ginti hai.

**Letter ki nayi copy apna group dobara banati hai, usme jodti nahi.**
