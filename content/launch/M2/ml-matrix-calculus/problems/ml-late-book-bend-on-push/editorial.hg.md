## Samasya

**Loss, uska slope, aur diye hue dishaon mein weights hilne par slope ka badlaav nikalo.**

```text
Input         Output
1             0.693147181
1 2 1 0.5 0   -0.500000000 -1.000000000
1             0.750000000 0.500000000
1
0 0
1 2
1 0
```

`w = 0` par record 0.25 ki taakat se modta hai. Dhakka uska score 1 se hilata hai, isliye slope record ke 0.25 hisse se badalta hai, (0.25, 0.5), plus penalty ka (0.5, 0).

## Samasya samjho

- Count 3 ka matlab hai record ko teen baar likhna.
- Labels -1 aur 1 hain, isliye jaana pehchaana `p - y` yahan slope nahi hai.
- Penalty teesre result mein `lam * v` jodti hai.

> **Note:** Bade score wale records, sahi hon ya galat, loss ko mushkil se modte hain. Sirf duvidha wale records modte hain.

## Hal tak pahuncho

### Example 1: do weights wala ek record

x = (2, 1), w = (0, 0), v = (1, 1) lo, penalty nahi. Score 3 ki speed se hilna shuru karta hai. Times 0.25 ye 0.75 hai. x se wapas: (1.5, 0.75).

**Kyun ye example?** Isme wo teen chhote steps dikhte hain jo poori table ki jagah lete hain.

### Brute force

Weights ke har pair ki table bharo aur multiply karo. 12000 weights par 144 million cells chahiye, memory se zyada.

### Optimal

Har record dhakke ko ek number $x_i \cdot v$ ki tarah dekhta hai. Phir uska slope us number times $c_i \, p_i(1-p_i)$ bata counts ka sum se badalta hai, disha $x_i$ mein. Isliye `X` se ek baar jaana aur ek baar wapas aana jawab de deta hai. $p$, $1-p$ aur loss ko `np.logaddexp` se likho, jo kisi bhi score par finite rehta hai.

## Code likho

Input padho, `loss_slope_bend` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n d k) hai aur extra space O(n k + d k) hai.

Aam galti: Doosre slope mein label chhod dena. Wo ek baar slope se aata hai aur ek baar dhakke se, aur $(-1)^2 = 1$.

**Badi table ko ek vector par lagana ho to vector ko uske factors se guzaaro.**
