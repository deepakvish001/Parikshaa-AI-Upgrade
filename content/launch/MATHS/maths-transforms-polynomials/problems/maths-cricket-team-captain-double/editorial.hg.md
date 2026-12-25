## Samasya

**Har total ke liye ek captain aur har player ke scoring tareeke ke chunaav gino.**

```text
Input     Output
3         0 2 2 3 1 3 1
1 1 1
1 0 1
2 1 0 1
```

Captain 1 ho to team 1, 3, 3 ya 5 banati hai; captain 2 ho to 2, 3, 4 ya 5; captain 3 ho to 1, 2, 5 ya 6. In baarah values ko ginne par 0 2 2 3 1 3 1 milta hai.

## Samasya samjho

- `w[r]` tareeke ginta hai, isliye players ke beech results multiply hote hain.
- Captain ke `r` runs total me `2r` jodte hain.
- Jawab me `S+M+1` jagah hain kyunki sabse aage sabse bade `d` wala captain jaata hai.

> **Note:** Runs double karna aur captain ko do baar khilana alag baatein hain.

## Hal tak pahuncho

### Example 1: do chhote players

Dono players 0 ya 1 banate hain. Pehla captain ho to totals (1 + x²)(1 + x) = 1 + x + x² + x³ hain. Doosra captain bhi yahi deta hai, to counts 2 2 2 2 hain.

**Kyun ye example?** Isse dikhta hai ki har captain ek product deta hai aur jawab unka jod hai.

### Brute force

Har captain ke liye players ko ek-ek karke multiply karo. Do tables rakh kar players ek-ek jodna bhi 25000 players par karib 2 billion steps leta hai.

### Optimal

Player `i` ko `F(x)` likho; captain banne par wo `F(x²)` hai. Players ke group ke liye `A`, bina captain ka product, aur `B`, theek ek captain wale products ka jod, rakho. Do halves `A = A1·A2` aur `B = B1·A2 + A1·B2` se judte hain. List ko baar-baar aadha karo. Har level par total lambai karib `S` ke polynomials multiply hote hain, to number theoretic transform se total `O(S log² S)` hai.

## Code likho

Input padho, `captainTotals` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:maths-cricket-team-captain-dou-run]]

Time complexity O(S log² S) hai aur extra space O(S log S) hai.

Aam galti: captain ka polynomial square karna. Wo do alag scores ginta hai, ek score do baar nahi.

**Lambe product me ek factor badle to product ke saath jod bhi le kar chalo.**
