## Samasya

**Har L aur v ke liye plot 1 se pehli L ghantiyon par chal kar plot v par khatam hone wale walks gino.**

```text
Input   Output
2 2 3   5
AB      2
BA      2
11
10
01
11
4 1
3 1
2 2
```

Pehli chaar ghantiyan `A B B A` hain. Har ghanti counts ke pair ko badalti hai, aur chauthi ke baad wo (5, 2) hai.

## Samasya samjho

- `words[k]` batata hai ki letter `k` ek round me kya ban jaata hai.
- Block `(x, d)` wo hai jo letter `x` `d` rounds ke baad banta hai.
- Ghantiyon ka kram har query me same hai; sirf `L` aur `v` badalte hain.

> **Note:** Kram ka repeat hona zaroori nahi hai, isliye kisi ek period ki power nahi le sakte.

## Hal tak pahuncho

### Example 1: AB aur BA wale words, chhe ghantiyan

Kram `A B B A B A A B` hai. 6 ghantiyon ke liye `A` ka 2 round wala block `ABBA` fit hota hai. Phir `B` ka 2 round wala block `BAAB` aata hai, 4 letters ka, par sirf 2 ghantiyan bachi hain. To uske andar jao: uska pehla child `B` 1 round ke baad, `BA`, theek fit hota hai.

**Kyun ye example?** Pehle bade block ke baad bacha hissa kram ki shuruaat dobara nahi hai. Wo ek `B` block ki shuruaat hai.

### Brute force

Ghantiyan ek ek bajao aur har plot ki ginti update karo. Ek query `L · m²` leti hai, limits par lagbhag 4 · 10^20 steps.

### Optimal

Ek ghanti ek matrix hai, aur lagataar ghantiyan unke matrices ka kram me product hain. Block `(x, d)` uske word ke letters `y` ke blocks `(y, d-1)` ko jodne se banta hai. To length ek sum hai aur matrix zyada se zyada 4 matrices ka product. Inhe tab tak banao jab tak `A` ka block 10^18 tak na pahunche, lagbhag 60 rounds, aur lengths ko cap karo taaki overflow na ho. Query me sirf counts ki row rakho. `A` se neeche utro: jo child block fit ho use lagao aur length ghatao, aur pehle jo fit na ho us child ke andar jao. Har level par zyada se zyada 4 row guna matrix steps lagte hain.

## Code likho

Input padho, `bellWalks` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:garden-walks-bells-grow-by-rul-run]]

Time complexity O(D · s · 4 · m³ + q · D · 4 · m²), D ≤ 60 rounds hai aur extra space O(D · s · m²) hai.

Aam galti: `A` ke sabse bade block ke baad phir `A` ke blocks se shuru karna. Agli ghantiyan kisi aur letter ki hain.

**Khud jaise hisson wale kram me har letter aur har level ka ek matrix chahiye, ek power nahi.**
