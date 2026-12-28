## Samasya

**Har score ko uske chance mein, aur chance aur uske ulte ke logarithm mein badlo, score kitna bhi bada ho.**

```text
Input                Output
2                    0.500000000 0.880797078 0.119202922
3                    -0.693147181 -0.126928011 -2.126928011
0.000 2.000 -2.000   -0.693147181 -2.126928011 -0.126928011
1                    0.006692851
-5.000               -5.006715348
                     -0.006715348
```

Score 2 se 1 / (1 + 0.135335) = 0.880797 milta hai. Uska logarithm -0.126928 hai, aur bache hue 0.119203 ka logarithm -2.126928 hai.

## Samasya samjho

- Output mein chance 0 ya 1 tak round ho sakte hain, par unke logarithm kabhi infinite nahi hote.
- Score $z$ ka $1 - p$ wahi hai jo score $-z$ ka $p$ hai.
- Ek beej ke dono logarithm mein hamesha theek $z$ ka farq hota hai.

> **Note:** Float lagbhag $10^{308}$ tak ke numbers rakhta hai. Power $e^{710}$ usse bhi badi hai, aur 1 ke paas float lagbhag $10^{-16}$ se chhota gap nahi dikha sakta.

## Hal tak pahuncho

### Example 1: ek bahut pakka beej

$z = 40$ lo. Power $e^{-40}$ lagbhag 0.000000000000000004 hai. 1 mein jodne par wo gayab ho jaati hai, isliye computer $p = 1$ aur $1 - p = 0$ rakhta hai. 0 ka logarithm minus infinity hai. $\log(1 - p)$ ki asli value -40 hai.

**Kyun ye example?** 40 par formula theek lagta hai, koi overflow nahi hota, phir bhi jawab kho jaata hai.

### Brute force

Ek ek beej lekar score ke sign se roop chunna sahi hai aur 20,000 steps leta hai. NumPy mein wahi chunaav poore array ke liye ek saath hota hai.

### Optimal

Pehle $p$ ko logarithm ke andar daalo: $\log(p) = -\log(1 + e^{-z})$. Ye do exponentials, $e^0$ aur $e^{-z}$, ke sum ka log hai, minus ke saath. `np.logaddexp` bade wale ko bracket se bahar nikaalta hai, isliye bachi hui power 0 se zyada nahi hoti. Wahi call $z$ ke saath $\log(1 - p)$ deti hai. Chance pehle jawab ka exponential hai, jo zyada se zyada 0 tak ghat sakta hai.

## Code likho

Input padho, `seed_chances` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: Chance ko ek chhote number se 0 se door dhakelna. Infinity chali jaati hai, par lagbhag -34.5 se neeche har score ko wahi galat logarithm milta hai.

**Pehle logarithm ke andar algebra karo, phir compute karo.**
