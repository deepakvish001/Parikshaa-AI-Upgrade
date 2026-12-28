## Samasya

**Card dar card training wale loop ko theek karo, taaki card ki dono rows purani values se seekhein aur start tables sahi salamat rahein.**

```text
Input               Output
1                   1.01347500
1 1 2 1 1 0.1 0.1   1.14000000 0.64500000
0 0 3               1.14000000 1.06500000
1.0 0.5
1.0 1.0
```

Magazine ki row ko passenger ke purane numbers 1 aur 0.5 lene hain, jisse 1.14 aur 1.065 milta hai; bigde program ne 1.14 aur 0.645 liye aur 1.161 aur 1.08675 paaya.

## Samasya samjho

- Dono updates ek hi pal ke hain: dono slopes ek hi point par liye jaate hain.
- $\lambda$ har card par dono rows ke har number ko thoda 0 ki taraf kheenchta hai.
- Jis row ka card nahi wo kabhi nahi hilti.

> **Note:** Bigda program bhi seekhta hai, aur uska error bhi girta hai. Isiliye ye galti lambi chalti hai: kuch crash nahi hota, bas numbers rule wale nahi hote. Ek card ka haath se kiya hisaab ise pakad leta hai.

## Hal tak pahuncho

### Example 1: ek card, ek number

p = 1, q = 2, r = 4, rate 0.1, shrink 0. Andaza 2 hai, isliye e = 2. Naya p = 1 + 0.1 · 2 · 2 = 1.4. Naya q = 2 + 0.1 · 2 · 1 = 2.2, purane p ke saath. Naye p ke saath 2 + 0.1 · 2 · 1.4 = 2.28 aata.

**Kyun ye example?** Ek number ho to sab kuch dimaag mein ho jaata hai, aur dono jawab saaf alag dikhte hain.

### Brute force

Saadi lists lo aur har row ke liye nayi list banao. Purana kabhi overwrite nahi hota, isliye ye galti ho hi nahi sakti. Steps utne hi hain, bas dheeme.

### Optimal

Shuru mein `P` aur `Q` ki copy lo. Har card par passenger ki row ki copy lo, error nikalo, table mein passenger ki row badlo, phir copy se magazine ki row badlo. Magazine ki row ko copy nahi chahiye, kyunki wo sabse baad mein badalti hai. Round ka error saare cards par ek array expression hai.

## Code likho

Input padho, `learn_tastes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(rounds · n · k) hai aur extra space O((passengers + magazines) · k) hai.

Aam galti: Ye maan lena ki `p = P[u]` nayi array banata hai. Whole number index par NumPy view deta hai, aur `+=` usi ke zariye likhta hai. Indexes ki list hoti to copy milti.

**Row mein likhne se pehle poochho ki uski purani value kise abhi chahiye.**
