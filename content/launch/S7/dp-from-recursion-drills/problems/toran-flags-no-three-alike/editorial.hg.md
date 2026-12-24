## Samasya

**m rangon ke n jhandon ki wo lines gino jinme teen lagataar ek rang kahin na ho.**

```text
Input   Output
5 2     16
```

2 rangon se 5 jhandon ki 32 lines me se 16 allowed hain.

## Samasya samjho

- `n` line ki lambai hai aur `m` rangon ki ginti.
- Do lagataar ek jaise chalte hain, teen nahi.
- Ginti modulo 1000000007 me print hoti hai.

> **Note:** State: line ke ant me kitne ek jaise jhande hain, ek ya do. Transition: alag rang, ya wahi rang ek baar aur. Base case: ek jhanda, m lines.

## Hal tak pahuncho

### Example 1: teen rang aur teen jhande

m = 3 lo. Ek jhande par single = 3 aur double = 0. Do jhandon par single = 3 × 2 = 6 aur double = 3. Teen jhandon par single = 9 × 2 = 18 aur double = 6, kul 24.

**Kyun ye example?** Ye itna chhota hai ki check ho jaata hai: 27 lines me se ek rang wali 3 lines ghatao.

### Brute force

Positions par recursion karo aur har rang try karo, teesra ek jaisa chhod kar. Ye karib m ki power n lines dekhta hai, jo 30 jhandon par hi namumkin hai.

### Optimal

Line ka aage ka hisaab sirf is par tika hai ki ant me kitne ek jaise jhande hain. To do gintiyan rakho. Alag rang ke m − 1 choices hain aur wo dono gintiyon se ek ki nayi run shuru karta hai. Wahi rang sirf ek wali run ke baad chalta hai, aur do ki run banata hai. Har naya jhanda sirf pichhli do gintiyan padhta hai, to do variables kaafi hain.

## Code likho

Input padho, `toranWays` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:toran-flags-no-three-alike-run]]

Time complexity O(n) hai aur extra space O(1) hai.

Aam galti: naye double me purana double bhi jodna. Isse ek rang ka teesra jhanda allow ho jaata hai.

**Jab rule lagataar ginti par rok lagaye, to us ginti ko state me rakho.**
