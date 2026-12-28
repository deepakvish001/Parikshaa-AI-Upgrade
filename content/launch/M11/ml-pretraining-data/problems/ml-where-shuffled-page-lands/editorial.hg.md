## Samasya

**Buffer se milaaye gaye stream ke ek page ke liye chance nikalo ki wo zyada se zyada p jagah par aaye, aur uski expected jagah, steps mein chale bina.**

```text
Input   Output
2       0.500000000 0.937500000
5 2 4   0.500000000 1.875000000
0 0     0.875000000 1.875000000
2 1     1.000000000 3.500000000
2 3     0.250000000 1.500000000
4 4     1.000000000 1.500000000
4 9 2
1 0
3 3
```

Case 1 mein page 2 tab andar aata hai jab step 0 par page 0 ya 1 nikalta hai, isliye wo step 1 se chuna ja sakta hai, har baar 1/2 chance se: jagah 1, 2, 3 ke chance 1/2, 1/4, 1/8 hain.

## Samasya samjho

- Pehla sambhav step $e = \max(0, i - B + 1)$ hai.
- Ant se pehle $S = \max(0, n - B)$ steps hain aur $D = \min(n, B)$ aakhri jagah.
- $\rho = (1 - 1/B)^{S - e}$ ant tak bachne ka chance hai.

> **Note:** Pehle padhe pages average mein pehle hi rehte hain: B ka buffer page ko lagbhag B jagah hi hilata hai, isliye chhota buffer kharab shuffle karta hai.

## Hal tak pahuncho

### Example 1: teen pages, do slots

n = 3, B = 2, page 0. Ant se pehle ek step, isliye $\rho = 1/2$, $D = 2$. Jagah 0 ka chance 1/2; warna wo aakhri do jagahon 1 aur 2 mein hai, har ek 1/4. Mean: 0.5 · 0 + 0.25 · 1 + 0.25 · 2 = 0.75, aur formula (0 + 1) · 0.5 + 0.5 · (0 + 0.5) = 0.75 deta hai.

**Kyun ye example?** Ye mel ke dono hisse aise case par jaanchta hai jo poora likha ja sake.

### Brute force

Slots ka har chunaav likhna $B^{n-B}$ ki tarah badhta hai; n = 30 bhi pahunch se bahar hai, aur yahan n $10^{15}$ hai.

### Optimal

Har step har slot barabar sambhav hai, isliye pehle sambhav step ke baad page har step $1/B$ chance se nikalta hai, pehle chahe jo hua ho: jagah $e$ plus ek geometric intezaar hai, $S$ par kata hua. Tab jagah p tak ka chance ant se pehle $1 - r^{p - e + 1}$ hai aur baad mein $1 - \rho + \rho (p - S + 1)/D$, jahan $r = 1 - 1/B$. Geometric hissa jodne se chhota mean milta hai: $(e + B - 1)(1 - \rho) + \rho (e + (D - 1)/2)$. $r^k$ ko $\exp(k \cdot \text{log1p}(-1/B))$ aur $1 - r^k$ ko `expm1` se nikalo.

## Code likho

Input padho, `where_it_lands` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q) hai aur extra space O(q) hai.

Aam galti: `(1 - 1/B) ** k` likhna. $B = 10^{13}$ par number `1 - 1/B` pehle hi round ho chuka hai, aur power us galti ko k guna kar deti hai.

**Shuffle buffer ek geometric intezaar hai jiske baad ant mein ek nishpaksh draw hota hai.**
