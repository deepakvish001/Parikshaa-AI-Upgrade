## Samasya

**Patti ko mirrored tukdon me cuts ke sabse kam total daam me kaato.**

```text
Input     Output
aabab     3
5 3 4 9
```

`aabab` me daam 5, 3, 4, 9 hain. Khaane 2 ke baad ek cut `aa` aur `bab` deta hai, kharch 3. Doosre sahi chunav, jaise `a`, `aba`, `b`, 5 + 9 = 14 lete hain. To 3 sabse chhota hai.

## Samasya samjho

- Cut do khaanon ke beech hota hai aur uska apna daam hai.
- Har tukda dono siron se ek jaisa padhna chahiye.
- Ek khaana hamesha mirrored hai, isliye koi na koi jawab hota hai.

> **Note:** Tum paisa kam karte ho, cuts ki ginti nahi.

## Hal tak pahuncho

### Example 1: do saste cut ek mehenge cut se achhe

`abab` lo, daam 1, 1000, 1. Khaane 3 ke baad cut `aba` aur `b` deta hai, kharch 1. Khaane 1 ke baad cut `a` aur `bab` deta hai, kharch 1. Khaane 2 ke baad wala cut bekaar hai, kyunki `ab` mirrored nahi.

**Kyun ye example?** Isse dikhta hai ki chunav cuts ki ginti nahi, daam tay karte hain.

### Brute force

Cut ki jagahon ka har set aazmaao, 2 ki power n − 1 sets. 2000 khaanon par ye kabhi khatam nahi hoga.

### Optimal

Maano `best[j]` pehle khaanon se `j` tak ka sabse sasta tareeka hai. Aakhri tukda kisi `i` se shuru hota hai aur mirrored hona chahiye; uske pehle `best[i-1] + c[i-1]` hai, ya kuch nahi agar `i` pehla khaana ho. `i..j` mirrored hai ya nahi, ye andar wale `i+1..j-1` se pata chalta hai, isliye true false ki ek row kaafi hai.

## Code likho

Input padho, `cheapestCuts` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:binding-strip-cheapest-mirrore-run]]

Time complexity O(n^2) hai aur extra space O(n) hai.

Aam galti: pehle cuts ki ginti kam karna aur phir unme daam dekhna.

**Aakhri tukda tay karo, aur mirror ko andar se bahar jaancho.**
