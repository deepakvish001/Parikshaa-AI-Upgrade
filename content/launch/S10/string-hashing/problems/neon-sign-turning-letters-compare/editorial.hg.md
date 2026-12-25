## Samasya

**Batao ki badalte sign ke do blocks barabar hain, ek common turn ke baad barabar hain, ya dono nahi.**

```text
Input      Output
6 4        1
abcbcd     2
2 1 4 3    0
1 4 6 25
2 1 4 3
2 1 2 3
```

`abc` aur `bcd` ke kadam 1, 1 hi hain par pehle akshar alag hain, to 1. Ek turn ke baad dono `abc` padhte hain, to 2.

## Samasya samjho

- Turn range ke har akshar ko alphabet me aage le jaata hai.
- Jawab 1 ka matlab dono blocks ka shape ek hai.
- Comparison us waqt ke sign par hota hai.

> **Note:** Range ke aksharon me constant jodna normal hash me fit nahi hota, kyunki `z` ghoom kar `a` ban jaata hai.

## Hal tak pahuncho

### Example 1: ek turn, do kadam

`dddd` lo. Andar ke kadam 0, 0, 0 hain. Positions 2 se 3 ko ek baar ghumao: sign `deed` ho gaya. Sirf position 2 wala kadam 1 bana aur position 4 wala 25.

**Kyun ye example?** Lamba turn bahut akshar badalta hai par kadam sirf uske dono siron ke.

### Brute force

Akshar ek-ek karke ghumao aur milao. 100000 chaude events me ye karib 10 billion steps hai.

### Optimal

Kadam i ko akshar i minus akshar i-1, modulo 26 maano. Do blocks ka shape tab ek hai jab unke andar ke kadam (pehla chhod kar) barabar hon. l se r ka turn kadam l me k jodta hai aur kadam r+1 se k ghatata hai. Har kadam guna base^i ko Fenwick tree me rakho. Block ka hash do prefix sums ka farak hai; doosre start ki power se guna karke align karo. Shape mile to plain kadmon ka doosra Fenwick tree pehle akshar deta hai: barabar to 2, warna 1.

## Code likho

Input padho, `signAnswers` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:neon-sign-turning-letters-comp-run]]

Time complexity O((n + q) log n) hai aur extra space O(n) hai.

Aam galti: block me aane wale kadam ko bhi hash karna, jo bahar ke akshar par tikta hai.

**Jab operation poori range ko ek tarah badle, to differences ka hash lo.**
