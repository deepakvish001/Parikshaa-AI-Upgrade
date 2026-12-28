## Samasya

**Noise model se sirf K sawaal poochkar photos ka batch theek karo, chune hue dinon ke beech kood kar, har photo ka apna naya noise.**

```text
Input            Output
1                1.756334
2 1 3 2          1.605979
0.5
0.3
0.81 0.64 0.25
0 1
2.0
2.0
0.5
0.5
9.0
9.0
```

Stops 3, 2 aur 0 hain. Day 2 par pehli photo 0.8 guna 1.748334 + 0.6 guna 1.3 = 2.178667 hai, aur aakhri chhalaang use 1.756334 banati hai.

## Samasya samjho

- Stops upar round hote hain, isliye pehla hamesha day `T` hai.
- Model ko asli din milta hai, `a / T`, stop ka number nahi.
- Day 0 wali chhalaang par share 1 hai, isliye noise ke dono hisse gayab ho jaate hain.

> **Note:** `eta` 0 par ek hi shuruaat se hamesha ek hi photo aati hai. `eta` 1 aur saare din use hon to ye wahi purani din ba din ki chaal hai.

## Hal tak pahuncho

### Example 1: do stops

Ek number, chup model (`A` = 0, `c` = 0), day 1 aur 2 par shares 0.64 aur 0.16, photo 0.2, `eta` 1, naya noise 0.5. Clean guess 0.5 hai. Failaav 0.36 / 0.84 guna 0.75 ka root hai, yaani 0.5669. Nayi photo 0.8 guna 0.5 + 0 + 0.2835 = 0.6835 hai, aur aakhri chhalaang 0.8 se divide karti hai: 0.8543.

**Kyun ye example?** Noise guess 0 hai, isliye sirf saaf hissa aur naya hissa dikhta hai.

### Brute force

Photo by photo chalo, days aur numbers par loops ke saath. Jawab sahi aata hai, par number aur `A` ki entry ke har product par Python ka ek step lagta hai.

### Optimal

Purane noise ka multiple $\sqrt{1 - s_b - \sigma^2}$ hai, kyunki independent noise ke variances judte hain. Shares ke aage 1 aur stops ke peeche 0 lagao, phir padosiyon par loop chalao. `eta` column ho to ek chhalaang poore batch par bas kuch operations hai.

## Code likho

Input padho, `few_steps` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(T + K · N · D^2) hai aur extra space O(N · D + T) hai.

Aam galti: Naya noise jodte waqt purane noise ko $\sqrt{1 - s_b}$ par hi chhod dena. Tab photo mein apne din se zyada noise hota hai, aur model aisi cheez dekhta hai jo usne training mein kabhi nahi dekhi.

**Saaf photo ka andaaza lagao, phir use jis din tak chaho kharab karo; wo pichhla din hi ho, ye zaroori nahi.**
