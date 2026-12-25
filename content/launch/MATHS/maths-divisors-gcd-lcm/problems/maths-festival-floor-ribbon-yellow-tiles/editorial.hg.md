## Samasya

**Kone se kone tak jaane wale ribbon se cross hue peele tiles gino.**

```text
Input   Output
1       8
6 10
```

6 by 10 farsh do 3 by 5 blocks me toot-ta hai, aur har ek 4 peele tiles deta hai.

## Samasya samjho

- Tile tabhi ginta hai jab ribbon uske andar se jaye.
- Row i, column j wala tile peela hai jab i + j even ho.
- Sides ek billion tak hain, to ribbon par tile tile chalna bahut slow hai.

> **Note:** Ribbon par aage badhte hue agle tile me ya to kinare se aate ho (colour badalta hai) ya kone se (row aur column dono saath, colour wahi).

## Hal tak pahuncho

### Example 1: 4 by 6 ka farsh

gcd(4, 6) = 2, to do 2 by 3 blocks hain. Block me 2 + 3 - 1 = 4 tiles badalte colour ke, 2 peele. Doosra block row 2, column 3 se shuru hota hai, to laal se shuru hai, phir bhi 2 peele. Total 4.

**Kyun ye example?** Doosra block doosre colour se shuru hota hai, aur even lambai ise chhupa deti hai.

### Brute force

Har tile check karo. n × m checks, sabse bade farsh par lagbhag 10^18.

### Optimal

Ribbon par beech me sirf g - 1 corner aate hain, `g = gcd(n, m)`. To `p = n/g` by `q = m/g` ke g barabar blocks hain, aur block ke andar ribbon ek baar me row ya column me se ek hi badalta hai. Block me `p + q - 1` tiles badalte colour ke hain. Block i (ip, iq) se shuru hota hai. p + q even ho to p aur q dono odd (dono coprime), har block peele se shuru aur ek peela extra: `g(p+q)/2`. p + q odd ho to lambai p + q - 1 even, har block aadha peela: `g(p+q-1)/2`.

## Code likho

Input padho, `yellowTiles` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:maths-festival-floor-ribbon-ye-run]]

Time complexity O(log(min(n, m))) per floor hai aur extra space O(1) hai.

Aam galti: n + m - g ka seedha aadha lena. g extra peele tiles jud jaate hain aur aadha galat ho jaata hai.

**gcd par todo, phir ek block ke andar parity dekho.**
