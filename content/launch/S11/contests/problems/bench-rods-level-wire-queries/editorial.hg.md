## Samasya

**Chhupi hui ranges ke andar judne wale jode gino aur unki lambaiyan jodo.**

```text
Input       Output
5 3         6 10
5 2 4 4 6   3 4
0 4         2 2
0 2
2 4
```

`5 2 4 4 6` me chhe taar hain, jisme pehli se aakhri dandi wala lamba taar bhi hai.

## Samasya samjho

- Taar ban sakta hai ya nahi, ye sirf beech ki dandiyon par depend karta hai.
- Isliye range kaatne se koi naya taar nahi banta.
- Ek sawaal ka answer agle sawaal ko tay karta hai.

> **Note:** Sawaal chhupe hain, isliye unhe sort karke ek saath solve nahi kar sakte.

## Hal tak pahuncho

### Example 1: Chhoti line

Unchai `3 1 2` me taar 1-2, 2-3 aur 1-3 hain, total lambai 4.

**Kyun ye example?** Dandi 2 dono siron se chhoti hai, isliye lamba taar banta hai.

### Brute force

Har sawaal me range par chalna lagbhag `n · q` yaani `1.6 · 10^9` hai.

### Optimal

Ghatti unchaiyon ka stack rakho. Nayi dandi har hatne wali chhoti dandi se judti hai aur phir stack ki agli se; barabar dandi bhi hata di jaati hai. Isse `2n` se kam taar milte hain. Taar `[l, r]` ke andar tab hai jab right sira range me ho aur left sira kam se kam `l` ho. Right siron par segment tree banao jiske node sorted left sire aur lambaiyon ke prefix sum rakhein, aur `O(log n)` nodes me binary search karo.

## Code likho

Input padho, `wireQueries` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:bench-rods-level-wire-queries-run]]

Time complexity O((n + q log n) log n) hai aur extra space O(n log n) hai.

Aam galti: Barabar unchai ko chhoti jaisa maan lena, jisse taar barabar dandi ke paar chala jaata hai.

**Pehle gino ki achhe jode total kitne ho sakte hain.**
