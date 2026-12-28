## Samasya

**Sabse kam visitors nikaalo jinse asli badlaav kaafi baar pakda jaaye, aur unhe dinon mein badlo.**

```text
Input                       Output
1                           3841 3841 8
0.1 0.2 0.5 0.05 0.8 1000
```

Barabar split mein $a = 0.6258$ aur $b = 0.6255$. Phir $\sqrt{N} = (1.96 \cdot 0.6258 + 0.8416 \cdot 0.6255) / 0.02 = 87.65$, isliye N lagbhag 7681.7 hai.

## Samasya samjho

- `lift` relative hai: 0.1 ke rate par 0.2 se 0.12 banta hai.
- `alpha` dono taraf bantta hai, `power` ek hi taraf dekhta hai.
- Dono groups ko alag alag upar round karo, phir dinon ko.

> **Note:** Uneven split mein zyada visitors lagte hain. Chhota group hi noisy hota hai, aur bade group mein aur log jodne se kam hi madad milti hai.

## Hal tak pahuncho

### Example 1: 0.5 se 0.6 ka badlaav

Barabar split, alpha 0.05, power 0.5. Power ka point 0 hai, isliye sirf limit ginti hai: $a = \sqrt{0.55 \cdot 0.45 \cdot 4} = 0.995$ aur $\sqrt{N} = 1.96 \cdot 0.995 / 0.1 = 19.5$. N 380.3 hai, isliye har page par 191 log.

**Kyun ye example?** Power aadha ho to limit theek asli gap par baithti hai, jise sochna aasan hai.

### Brute force

Diye N ke liye limit paar karne ka chance likho aur interval ko aadha karte jao jab tak N na mile. Chalta hai, har trial par lagbhag 200 steps.

### Optimal

$s_0 = a/\sqrt{N}$ aur $s_1 = b/\sqrt{N}$ likho. Limit 0 se $z_{1-\alpha/2}\, s_0$ door hai. `power` chance se paar hone ke liye use asli gap se $z_{power} \cdot s_1$ pehle hona chahiye. Isliye $|q-p| = (z_{1-\alpha/2}\, a + z_{power}\, b)/\sqrt{N}$, aur isse N milta hai.

## Code likho

Input padho, `trial_days` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(t) hai aur extra space O(1) hai.

Aam galti: Do barabar groups ka formula lekar uske total ko w se baantna. Share 0.1 ho to trial lagbhag teen guna chhota reh jaayega.

**Do dooriyon ko gap bharna hai; unhe root N chhota karta hai.**
