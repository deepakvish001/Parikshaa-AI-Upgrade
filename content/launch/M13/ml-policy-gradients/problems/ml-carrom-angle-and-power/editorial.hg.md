## Samasya

**Batao ki khela gaya shot board ke scale par kitna likely tha, aur ye network ke do outputs ke saath kaise badalta hai.**

```text
Input      Output
1          -1.41893853 1.00000000 0.00000000
1 1 -5 2
1
0 -1 0
```

Raw 0 par dabaane se kuch nahi badalta, isliye sirf normal density maayne rakhti hai: ek spread door hone ka -0.5 aur constant ka -0.9189.

## Samasya samjho

- Har row ek shot hai, aur uske `d` numbers ke logs jode jaate hain.
- `half` har column mein alag hai.
- Clip `exp` se pehle lagta hai, aur range ke bahar `rho` se kuch nahi badalta.

> **Note:** Density 1 se upar ho sakti hai, isliye log positive bhi ho sakta hai. Board ke kinare ke paas wo bahut bada ho sakta hai.

## Hal tak pahuncho

### Example 1: kinare ke paas ka shot

Raw 3, mean 2, spread 1, half range 1. Normal hissa -0.5 - 0.919 = -1.419 hai. Slope 1 - tanh(3)² = 0.00987 hai, log -4.619. Isliye log p = -1.419 + 4.619 = 3.200. Derivatives mean ke liye 1 aur `rho` ke liye 1 - 1 = 0 hain.

**Kyun ye example?** Isse dikhta hai ki dabaane se kinare par density badi ho jaati hai.

### Brute force

Plain Python mein number number chalna bhi sahi hai, agar slope safe tareeke se likha ho; bas wo dheema hai.

### Optimal

Raw numbers ka tukda du board par h · (1 - tanh² u) · du ban jaata hai, isliye density us slope se bhaag hoti hai aur uska log ghatta hai. Exponentials se slope 4 / (e^u + e^-u)² hai; e^|u| bahar nikaalo to log 2 · (log 2 - |u| - log(1 + e^(-2|u|))) hai, har u ke liye safe. Slope mein na mean hai na `rho`. Isliye derivatives normal wale hi hain: z / sigma aur z² - 1, doosra wahan 0 jahan clip pakde hue hai.

## Code likho

Input padho, `shot_odds` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n d) hai aur extra space O(n d) hai.

Aam galti: log(1 - tanh² u) ke andar ek chhota number jod dena. u = 20 par sahi log -38.6 hai, aur chhota sa 0.000001 use -13.8 bana deta hai.

**Scale badlo, slope ke log se keemat chukao, aur us log ko computer ke round karne se pehle dobara likho.**
