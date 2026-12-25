## Samasya

**Upar aur baayein ke feeders diye hain; aakhri row aur aakhri column ki gintiyaan nikalo.**

```text
Input     Output
2 3 2 1   5 16 46
1 0 2     14 46
1 1
```

p = 2 aur q = 1 par rows 3, 6, 14 aur 5, 16, 46 hain. Hum doosri row aur teesra column print karte hain.

## Samasya samjho

- `top[j]` column `j` ko upar se, aur `left[i]` row `i` ko side se deta hai.
- Har daayein chaal par `p` lagta hai, har neeche chaal par `q`.
- Sirf door wala kinara print hota hai, kul `R + C` numbers.

> **Note:** Niyam linear hai, isliye door ki values feeders ke alag alag hisson ka jod hain.

## Hal tak pahuncho

### Example 1: ek feeder, ek target

Sirf `top[1] = 1` rakho aur kamra (2, 3) dekho. Feeder pehle neeche column 1 me utarta hai, phir 2 daayein aur 1 neeche kadam kisi bhi kram me: 3 raaste. Har raaste me do q aur do p hain, to value 3 · p² · q² hai.

**Kyun ye example?** Isse ek feeder ka theek hissa dikhta hai, pehle majboori wale kadam ke saath.

### Brute force

Grid ko kamra dar kamra bharo. Sabse bade size par 1.6 billion kamre hain.

### Optimal

Column j0 ka top feeder pehle neeche utarta hai, to `v(R, j)` me uska hissa C(R−1+d, d) · q^R · p^d hai, jahan `d = j − j0`. Ye sirf d par depend karta hai: `top` ko is list se convolve karo. Bottom se `e` rows upar wala left feeder pehle daayein jaata hai, aur uska hissa (e + j')! / (e! · j'!) · p^(j'+1) · q^e hai, `j' = j − 1`. q^e / e! ko feeder ke saath rakho, 1/j'! aur p ki power bahar lo, to bacha (e + j')!: factorials ke saath ek correlation. Aakhri column ke liye grid ghuma do: R aur C, top aur left, p aur q ki adla badli.

## Code likho

Input padho, `relayEdges` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:relay-huts-hill-edge-counts-run]]

Time complexity O((R + C) log(R + C)) hai aur extra space O(R + C) hai.

Aam galti: border feeder ko border ke saath chalne dena. Wo sirf apne bagal wale kamre ko deta hai.

**Linear grid niyam me poochho ki ek border value ek door cell ko kitna deti hai, phir us jod ko convolution banao.**
