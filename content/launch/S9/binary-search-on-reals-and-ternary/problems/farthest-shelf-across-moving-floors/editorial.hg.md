## Samasya

**`T` minute saare zones paar karne me aise lagao ki total side wali doori sabse badi ho.**

```text
Input   Output
3 15    12.000000000
3 1
3 1
3 1
```

Teeno zones same hain, to har ek ko 5 minute. 3 m gehraai par 5 m chalne se 4 m side me, aur 3 · 4 = 12.

## Samasya samjho

- `h[i]` wo gehraai hai jo paar karni hi hai, `v[i]` wahan ki speed.
- Saare zones ki side wali dooriyan judti hain.
- `-1` matlab seedha chalna bhi slow hai.

> **Note:** T kabhi seedhe time ke paas nahi, to koi doubtful case nahi.

## Hal tak pahuncho

### Example 1: ek slow zone aur ek fast zone

Zone A 3 m, speed 1; zone B 3 m, speed 2; T = 10. Seedha 4.5 minute leta hai. B me tirchha chalna sasta hai: wahan ek extra minute 2 m ki chaal deta hai. To B, A se kaafi zyada tirchha hona chahiye, aur T badhne par dono slants saath badhte hain.

**Kyun ye example?** Isse dikhta hai ki barabar time baantna ya ek seedhi line best nahi ho sakti.

### Brute force

Minutes zones me baanto aur pairs ke beech time khiskate raho. Kuch zones ke liye chalta hai, 10^4 ke liye bahut slow hai.

### Optimal

Best plan me har zone me ek aur minute same extra doori deta hai, warna time khiska dete. Wo rate v / sin(angle) hai, to sin(angle) / v har jagah same hai. Sabse tez zone ke angle ka tangent u chuno. r = v / top speed ho to ek zone (h / v) · sqrt((1 + u²) / (1 + (1 − r²) u²)) minute leta hai. Ye u ke saath badhta hai, to u ko bisect karo jab tak T lag jaye, phir h · r · u / sqrt(1 + (1 − r²) u²) jodo.

## Code likho

Input padho, `farthest` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:farthest-shelf-across-moving-f-run]]

Time complexity O(n · 200) hai aur extra space O(n) hai.

Aam galti: seedha sine bisect karna. 1 ke paas chhota sa badlav bahut badi doori banata hai aur precision chali jaati hai.

**Jab kai choices ek limit share karti hain, to wo ek number dhoondho jo sab me barabar ho.**
