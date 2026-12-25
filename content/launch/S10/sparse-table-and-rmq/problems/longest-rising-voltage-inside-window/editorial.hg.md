## Samasya

**Har shift ke andar readings ka sabse lamba strictly badhta hissa batao.**

```text
Input             Output
8 4               3
2 5 7 3 4 6 9 1   3
1 3               3
2 6               4
4 6
1 8
```

Shift 2 se 6 me readings 5, 7, 3, 4, 6 hain, aur sabse accha climb 3, 4, 6 hai.

## Samasya samjho

- Climb me har reading pichhli se zyada honi chahiye.
- Climb ka sirf shift ke andar wala hissa gina jaata hai.

> **Note:** Store ki hui climb length shift shuru hone se pehle tak ja sakti hai.

## Hal tak pahuncho

### Example 1: climb ke beech se shuru hone wali shift

1, 2, 3, 4, 2, 5 aur shift 3 se 6 lo. Pehla hissa 3, 4 hai, yaani 2 ghante. Uske baad store ki lengths 1 aur 2 hain. Jawab 2 hai.

**Kyun ye example?** Store ki lengths ka seedha maximum 4 bolta, jo shift ke bahar se shuru hota hai.

### Brute force

Har shift par chalo. 40000 ghanton ki 40000 shifts par ye 1.6 billion steps hai.

### Optimal

`up[i]` ghante `i` par khatam hone wale climb ki length hai. `last[i]` us climb ka aakhri ghanta hai jisme `i` hai. Shift ka pehla climb `l` se `min(last[l], r)` tak hai, to uski length pata hai. Baad ka har climb `l` ke baad shuru hota hai, isliye uski `up` values shift ke andar sahi hain. Bache hue ghanton par `up` ka maximum sparse table se lo aur pehle hisse se compare karo.

## Code likho

Input padho, `longestClimb` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:longest-rising-voltage-inside-run]]

Time complexity O(n log n + q) hai aur extra space O(n log n) hai.

Aam galti: poori shift par `up` ka range maximum le lena.

**Range me sirf left end ko chhoone wala run katta hai.**
