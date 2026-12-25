## Samasya

**k rassiyon se safe level hamesha batane wale sabse kam ghante batao.**

```text
Input     Output
5 2 1 3   6
```

5 levels, 2 rassiyan aur times 1 aur 3 ho to safe level ki 6 possible values hain. 5 ghanton me zyada se zyada 4 alag pehchaani ja sakti hain, aur 6 ghanton me 6.

## Samasya samjho

- `S` 0 bhi ho sakta hai, to `n + 1` possible jawab hain.
- Tikne wali rassi dobara kaam aati hai; tootne wali gayi.
- Har test ke bure result ke liye taiyaar rehna hai.

> **Note:** Ek rassi bachi ho to sirf level dar level chadh sakte ho. Zyada rassiyan badi chhalaang dene deti hain.

## Hal tak pahuncho

### Example 1: pehla level beech wala kyun nahi

2 rassiyan, dono times 1, aur 6 levels lo. 3 ghante hain to pehla test level 3 hai: toot jaaye to ek rassi level 1 aur 2 chadhti hai; tik jaaye to 2 rassiyan levels 4 se 6 do aur tests me dhoondhti hain. To 7 jawabon ke liye 3 ghante kaafi hain.

**Kyun ye example?** Test ki do taraf alag alag ginti ki values pehchaan sakti hain, isliye baantna aadha aadha nahi hota.

### Brute force

Possible jawabon aur rassiyon ki har ginti ke liye har pehla level try karo aur buri taraf lo. Isme karib n² · k steps lagte hain, n = 10^8 par namumkin.

### Optimal

Sawaal ulta karo. `G(T, c)` batata hai ki T ghante aur c rassiyon se S ki kitni values alag pehchaani ja sakti hain. Ek test unhe do groups me baantta hai. Rassi tike to `T − a` ghante aur c rassiyan bachti hain; toote to `T − b` ghante aur `c − 1` rassiyan. Level aisa chuno ki har taraf ko utna hi mile jitna wo sambhal sake: `G(T, c) = G(T − a, c) + G(T − b, c − 1)`. Test ke dono results fit hone chahiye, to `T < max(a, b)` par ginti 1 hai, aur bina rassi bhi 1. T badhao jab tak `G(T, k) ≥ n + 1` na ho. T kuch million tak hi jaata hai, aur sirf aakhri 101 times rakhne padte hain.

## Code likho

Input padho, `quickestTest` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:ropeway-rope-strength-with-spa-run]]

Time complexity O(T · k), T is the answer hai aur extra space O(max(a, b) · k) hai.

Aam galti: tests ki ginti aise nikaalna jaise dono results ka kharcha barabar ho. Tootne aur tikne ki keemat bahut alag ho sakti hai.

**Jab jawab chhota aur size bahut bada ho, to poochho ki ek diya jawab kitna size sambhal sakta hai.**
