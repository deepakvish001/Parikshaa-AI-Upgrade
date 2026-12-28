## Samasya

**Dono brackets ke multiplications gino, sasta chuno aur product usi tarike se banao.**

```text
Input     Output
1         12 5 BC
2 1 3 1   14
2         35
5
1 0 4
3
7
1
```

Sizes 2, 1, 3, 1 par ginti 12 aur 5 hai, isliye B aur C pehle milte hain. BC ek hi cell hai, 7.

## Samasya samjho

- Dono ginti sirf `p, q, r, s` se banti hain, cells ke numbers se nahi.
- Har tarike mein do products hain, aur dono ka kharch dena hai.
- Barabar ginti par jawab `AB` hai.

> **Note:** Brackets hil sakte hain, par tables jagah nahi badal saktin: `A B` aur `B A` alag tables hain, aur aksar unmein se ek hoti hi nahi.

## Hal tak pahuncho

### Example 1: ant mein ek list

Sizes 10, 10, 10, 1. Pehle tarike mein 10·10·10 = 1000 aur phir 10·10·1 = 100, yaani 1100. Doosre tarike mein 100 aur phir 100, yaani 200.

**Kyun ye example?** Aakhri table ek hi column hai. Use jaldi jodne se sab chhota rehta hai, aur isi liye network apne input ko pehle guna karta hai.

### Brute force

Teen loops se dono tarike karo aur saath mein gino. 30000 ke sizes par ek tarike mein ek arab se zyada steps lagte hain, aur uski beech ki table memory mein nahi aati.

### Optimal

`A B` ki shape `(p, r)` hai, isliye pehla tarika `p·q·r + p·r·s` leta hai. `B C` ki shape `(q, s)` hai, isliye doosra tarika `q·r·s + p·q·s` leta hai. Compare karo, phir sirf chune hue products karo. Python mein ye ginti seedhe whole numbers hain aur kabhi overflow nahi hoti.

## Code likho

Input padho, `cheaper_product` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(min(p r (q + s), q s (r + p))) hai aur extra space O(p s) and the smaller first product hai.

Aam galti: `A @ B @ C` likhkar NumPy par bharosa karna. Wo hamesha left se right chalta hai, isliye lambi pehli table par 900000000 cells maangta hai. Sirf pehla product ginna doosri aam galti hai.

**Jawab wahi, mehnat alag: guna karne se pehle sizes ko brackets chunne do.**
