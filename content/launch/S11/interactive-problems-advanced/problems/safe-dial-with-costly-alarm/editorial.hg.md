## Samasya

**Budget se zyada kharch kiye bina har tijori ka code dhundo.**

```text
Input        Output
1            7
10 1 2 6 7
```

Kharche 1 aur 2 par 0 se 6 units me 1, 1, 2, 3, 5, 8, 13 codes aate hain, to 10 codes ke liye 6 sabse kam hai, aur sawaal 7 dhund lete hain.

## Samasya samjho

- True jawab `a` leta hai, false jawab `b`.
- Limit tumhare apne raaste par kharch units ki hai, sawaalon ki ginti ki nahi.
- Budget sabse kam kaam karne wala hai, to kahin bhi galat split fail kar sakta hai.

> **Note:** Budget diya hua hai, phir bhi har chhote budget me kitne codes aate hain ye jaanna padta hai.

## Hal tak pahuncho

### Example 1: kharche 1 aur 2

a = 1 aur b = 2 par room 1, 1, 2, 3, 5, 8 badhta hai. 8 codes ka budget 5 hai. 5 poochho, kyunki true taraf f(4) = 5 codes aur false taraf f(3) = 3 rakh sakti hai. x agar 6 hai to jawab false, kharcha 2. 3 bache, ab 7 poochho, phir 6.

**Kyun ye example?** Isse dikhta hai ki split Fibonacci numbers par chalta hai, aadhe par nahi.

### Brute force

Har baar range ko aadha karo. Jab kharche bahut alag hon, to mehenge jawabon ka raasta budget se kaafi zyada kharch karta hai, jaise 40 baar 20 units.

### Optimal

f(c) maano sabse zyada codes jo c units me hamesha mil sakein. Sawaal unhe true taraf, jiske paas c - a units, aur false taraf, jiske paas c - b, me baantta hai. To f(c) = f(c - a) + f(c - b) jab dono jawab afford hon, warna 1. Table ek baar bharo, n par rok do, aur har step true taraf ko f(c - a) codes do. False taraf f(c - b) me fit ho jaati hai.

## Code likho

Input padho, `findCode` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:safe-dial-with-costly-alarm-run]]

Time complexity O(budget) per safe hai aur extra space O(budget) hai.

Aam galti: phir bhi halving karna, ya true taraf ko false wali jagah dena.

**Jab jawabon ke daam alag hon, to har branch kitna sambhal sakti hai us hisaab se baanto.**
