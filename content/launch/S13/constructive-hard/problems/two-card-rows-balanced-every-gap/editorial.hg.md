## Samasya

**2^k cards ki do rows banao jo har gap par barabar hon aur tay cards ko rakhen.**

```text
Input   Output
3       RRRBRRBR
RRRR    RRRBBBRB
```

Rows `R`, `R` se `RR`, `RB`, phir `RRRB`, `RRBR`, aur phir print hui rows tak badhti hain. Kisi step me swap nahi laga, kyunki saare tay cards laal hain.

## Samasya samjho

- Gap poori row par chalta hai, isliye `k = 12` me 4095 shartein ek saath hain.
- Ek akeli row ye nahi kar sakti: gap `n - 1` par usme ek hi pair hai.
- Tay jagahein theek naye aadhon ke pehle cards hain.

> **Note:** `R = +1` aur `B = -1` ho to shart ye hai: ek gap ke saare pairs ke products ka jod 0 ho.

## Hal tak pahuncho

### Example 1: k = 2, tay cards B, R, R

`B` aur `B` se shuru karo. Card 2 `R` hona chahiye, par doosri row `B` se shuru hoti hai. Isliye pehli row ulta aadha leti hai: `BR` aur `BB`. Card 3 bhi `R` chahiye, phir swap: `BRRR` aur `BRBB`. Gap 1 par 6 me se 2 + 1 pairs ek jaise hain.

**Kyun ye example?** Dono steps me swap lagta hai, isliye sign ka niyam saaf dikhta hai.

### Brute force

Saare rang try karo. 16 cards ki row me ye karib 4 billion row pairs hain.

### Optimal

Maano `a` aur `b` achhi rows hain. `a b` aur `a -b` dekho. Pehle aadhon ke andar ke pairs `a` ke products do baar dete hain, doosre aadhon ke andar ke `b` ke do baar, aur milkar ye 0 hain. Beech ke paar wale pair me ek card `a` ka aur ek `b` ka hai. Uska product ek baar plus aur ek baar minus ke saath aata hai. Isliye nayi rows achhi hain. Dono nayi rows jagah bhi badal sakti hain. Doosri row hamesha card 1 ke rang se shuru hoti hai, to wo kram chuno jisme naya aadha tay rang se shuru ho.

## Code likho

Input padho, `cardRows` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:two-card-rows-balanced-every-g-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: pehli row me aadha ulta karna par doosri row ko na badalna. Tab beech ke paar ke products jud jaate hain.

**Rows ko double karo, signs ko katne do, aur har step ki khuli choice se extra niyam poora karo.**
