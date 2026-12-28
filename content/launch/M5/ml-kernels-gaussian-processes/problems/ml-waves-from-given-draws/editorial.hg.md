## Samasya

**Har kernel ke peeche frequencies ka law dhoondho, diye gaye draws ko frequencies mein badlo, aur saare jodon ki table ke bina ridge predictions nikalo.**

```text
Input              Output
2                  0.49999788
1 1 1 1 city 1 1   0.76923890
0 2
1.0472
0.75
1 1 1 1 peak 1 1
0 2
1
0.75
```

City ka law Cauchy law hai, scale gamma. Uska chauthai hissa gamma se upar hai, isliye draw 0.75 se frequency 1 milti hai.

## Samasya samjho

- `U` ki har entry ek column ke liye ek frequency deti hai.
- `U` ki ek row ki frequencies ek hi wave ki hain.
- `lam` diagonal par ek baar judta hai, `n` se multiply nahi hota.

> **Note:** Naye kernel ka rank zyada se zyada 2D hai, isliye bade system mein 2D se zyada kaam ki directions hain hi nahi.

## Hal tak pahuncho

### Example 1: ek wave

Frequency 1 ki ek wave lo aur 0 aur 3.1416 par jaani hui rows, y 1 aur -1. Cosines 1 aur -1 hain, sines lagbhag 0. Lam 1 par cosine ka weight (1 + 1) / (2 + 1) = 0.6667 hai. 0 par nayi row ko 0.6667 milta hai.

**Kyun ye example?** Yahan ek division se jawab aata hai, jabki jodon ki table ko 2 by 2 system chahiye hota.

### Brute force

Saare jodon ki table bharo aur solve karo. 20,000 rows par sirf table hi 3.2 GB leti hai.

### Optimal

Square kind normal law ka wave average hai, variance 2 gamma. City aur peak jodidaar hain: scale gamma ka Cauchy law city deta hai, aur scale gamma ka do-tarfa exponential law peak deta hai. Har distribution function ko draws par ulta karo. Phir farq ka cosine todo: cos a cos b + sin a sin b. Har row 2D numbers ban jaati hai, D ke root se divide hokar, aur predictions inhi columns par ridge ki hain, size 2D ka system.

## Code likho

Input padho, `wave_predict` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n D (d + D) + D^3) hai aur extra space O(n D) hai.

Aam galti: Kernel jaisi shape wala law le lena. Sirf normal apni shape rakhta hai, aur wahan bhi chaudai ulat jaati hai.

**Farq wala kernel lehron ka average hai, aur lehrein columns mein toot jaati hain.**
