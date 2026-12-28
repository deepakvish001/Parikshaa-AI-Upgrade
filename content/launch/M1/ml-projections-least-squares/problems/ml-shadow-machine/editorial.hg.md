## Samasya

**Har wanted picture ke liye sabse paas wali picture nikaalo jo inks mila sakti hain, aur us table ke diagonal ka sum jo ye kaam karti hai.**

```text
Input    Output
1        2.000000
3 2 2    3.000000 4.000000 0.000000
1 1      -2.000000 0.000000 0.000000
0 1
0 0
3 4 5
-2 0 7
```

Pehle do dots mein har jodi ban sakti hai, aur teesra dot hamesha 0 rehta hai. Isliye (3, 4, 5) se (3, 4, 0) banta hai, aur diagonal 1 + 1 + 0 se 2.

## Samasya samjho

- Inks ki maatra nahi poochhi gayi, sirf unse bani picture.
- Pictures `wanted` ki rows mein hain, inks `inks` ke columns mein.
- Parchhai ko $P$ se dobara guzaro to kuch nahi badalta: $P P = P$.

> **Note:** Linear model mein $P$ naapi hui values ko fitted values mein badalti hai. Uske diagonal ka sum model ke free numbers ki ginti hai.

## Hal tak pahuncho

### Example 1: ek ink, do dots

Ink (1, 2), wanted (3, 1). Maatra (3 · 1 + 1 · 2) / (1 + 4) = 1 hai, isliye parchhai (1, 2) hai. Jo bacha, (2, -1), uska ink ke saath dot product 2 - 2 = 0 hai. Table [0.2, 0.4; 0.4, 0.8] hai, aur uske diagonal ka sum 1.

**Kyun ye example?** Ek hi ink right angle aur diagonal dono dikha deti hai.

### Brute force

Poori table banao aur multiply karo. 12,000 dots par usme 144 million numbers hain, 1 GB se zyada.

### Optimal

Jo bachta hai wo har ink se right angle par hota hai. Agar inks ki jagah lambai 1 ke, aapas mein right angle wale columns Q lo, to har maatra ek dot product hai aur parchhai Q(Qᵀp) hai. Qᵀp mein sirf k numbers hain. QQᵀ ke diagonal ka sum Q ke saare squares ka sum hai, har column ka ek: k.

## Code likho

Input padho, `closest_pictures` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(m · k^2 + m · k · count) hai aur extra space O(m · (k + count)) hai.

Aam galti: Har ink par alag parchhai lekar jod dena. Ek doosre ki taraf jhuki inks apna saanjha hissa do baar gin leti hain.

**Columns ko aapas mein right angle par lao, phir chhote raaste se multiply karo.**
