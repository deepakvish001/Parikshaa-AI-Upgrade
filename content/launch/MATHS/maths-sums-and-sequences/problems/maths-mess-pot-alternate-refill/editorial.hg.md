## Samasya

**`b` litre nikaal kar taaza sharbat daalne ke `n` din baad handi ka cheeni percent nikalo.**

```text
Input             Output
4                 50.000000
10 5 20 80 40 1   45.000000
10 5 20 80 40 2   62.500000
10 5 20 80 40 3   30.000000
4 4 7 30 90 5
```

10 litre ki handi ka aadha roz badalta hai. 20 percent se 50, phir 45, phir 62.5.

## Samasya samjho

- Har din ek weighted average hai: hissa `q = (v-b)/v` rehta hai, hissa `p = b/v` naya.
- Taaze sharbat ki mithaas badalti rehti hai, din 1, 3, 5 me `c1`.
- `n` 10^18 tak hai, to din din chalna namumkin hai.

> **Note:** Handi ek value par nahi rukti: odd din aur even din ki value ke beech jhoolti hai.

## Hal tak pahuncho

### Example 1: roz handi ka ek tihai

`v = 3`, `b = 1`, `x0 = 0`, `c1 = 90`, `c2 = 30` lo. Din 1 par 30. Din 2 par 30. Din 3 par 50. Do din ke steps se: `s = (q*90 + 30)/(1+q) = 54` aur ek pair ke baad `54 + (4/9)*(0 - 54) = 30`.

**Kyun ye example?** Dono tareekon se wahi 30 aata hai, to formula haath se check ho jaata hai.

### Brute force

Har din simulate karo. `n` karib 10^18 ho to hazaaron saal lagenge.

### Optimal

Do din jodo: `y = q^2 x + p(q c1 + c2)`. Jo value `s` is step me nahi badalti, usme `s = q^2 s + p(q c1 + c2)`, to `s = (q c1 + c2)/(1+q)`. Ghatao: `y - s = q^2 (x - s)`. Induction se `m` pairs ke baad `x = s + q^(2m)(x0 - s)`. `n` odd ho to `c1` wala ek din aur lagao. Power ek tez call hai, aur formula stable hai kyunki `1+q` kabhi chhota nahi.

## Code likho

Input padho, `sweetness` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:maths-mess-pot-alternate-refil-run]]

Time complexity O(log n) per question hai aur extra space O(1) hai.

Aam galti: value settle hui lag rahi hai soch kar simulation jaldi rok dena. Chhoti baalti me wo million din baad bhi chal rahi hoti hai.

**`x = q*x + c` me fixed value se doori naapo: wo bas `q` se ghatti hai.**
