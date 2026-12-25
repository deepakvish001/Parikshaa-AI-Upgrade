## Samasya

**Har token ko doosre form me badlo, numeral ya number.**

```text
Input   Output
2       14
XIV     LIX
59
```

`XIV` yani 10 - 1 + 5 = 14. Number 59 me 50 ke liye `L`, phir 9 ke liye `IX`.

## Samasya samjho

- Digit se shuru hone wala token number hai.
- Chhah pairs ghatate hain; baaki har letter jodta hai.
- Values 1 se 3999 tak hain.

> **Note:** Ek rule har sahi numeral padh leta hai, aur ek table har number likh deti hai.

## Hal tak pahuncho

### Example 1: number 1944 aur uska numeral

1944 me `M` (944 bacha), `CM` (44 bacha), `XL` (4 bacha), `IV`. Numeral `MCMXLIV` hai. Wapas padho: 1000 - 100 + 1000 - 10 + 50 - 1 + 5 = 1944.

**Kyun ye example?** Isme teen alag subtractive pairs hain, to table ki koi kami pakdi jaayegi.

### Brute force

Thousands, hundreds, tens aur ones ke hisse jodkar saare 3999 numerals banao, phir dhundho. Chalta hai, par chaalis strings type karni padti hain.

### Optimal

Padhne ke liye letters par chalo; agla letter bada ho to ghatao, warna jodo. Likhne ke liye table 1000 se 1 tak chalo aur har value jab tak fit ho use karo. Dono constant time lete hain.

## Code likho

Input padho, `convert` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-roman-numbers-on-film-run]]

Time complexity O(1) per token hai aur extra space O(1) hai.

Aam galti: table me `CD` aur `CM` chhod dena, ya har value sirf ek baar lena, jisse 3 `I` ban jaata hai.

**Subtractive pairs table me daalo, baaki greedy choice sambhal leti hai.**
