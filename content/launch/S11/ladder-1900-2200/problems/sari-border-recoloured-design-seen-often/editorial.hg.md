## Samasya

**Wo sabse badi lambai batao jiska design, colours ke naam badalne tak, `k` ya zyada jagahon par shuru hota hai.**

```text
Input           Output
7 2             4 1
4 7 4 9 1 9 6
```

Jagah 1 aur 4 ki windows dono "pehla colour, doosra, pehla, teesra" padhti hain. Lambai 5 ki koi window repeat nahi hoti.

## Samasya samjho

- `c[i]` colour codes hain; sirf ye matter karta hai ki kaun se knots barabar hain.
- `k` batata hai kitni shuruaati jagahein chahiye.
- Jawab ek lambai aur pehli jagah hai.

> **Note:** Agar lambai `L` ka design `k` baar aata hai, to uske pehle `L-1` knots bhi aate hain. Isliye jawab binary search ho sakta hai.

## Hal tak pahuncho

### Example 1: doori wala code

`5 8 5 5` ke liye har knot par likho ki wahi colour kitna peeche dikha tha: `0 0 2 1`. `9 4 9 9` ki list bhi `0 0 2 1` hai, to dono ek design hain.

**Kyun ye example?** Isse dikhta hai ki list naam bhool jaati hai aur sirf repeats yaad rakhti hai.

### Brute force

Har window ko shuru se naya naam do aur gino. Ek lambai ka kharcha lagbhag `n` guna `L` hai, aur `L` hazaaron me ho sakta hai, to ye slow hai.

### Optimal

`L` par binary search karo. Knot `i` ko uske pichhle use tak ki doori se likho agar wo use window ke andar hai, warna 0. Polynomial hash se window khisakao. Jab knot `left` nikalta hai, uski entry pehle se 0 hai, aur sirf usi colour ka agla knot apni doori se 0 ho jaata hai: wo term ghatao. Phir nayi aakhri entry jodo. Barabar hashes gino aur pehli window lo jiska count kam se kam `k` hai.

## Code likho

Input padho, `longestDesign` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:sari-border-recoloured-design-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: ye bhool jaana ki window ke bahar wala pichhla use 0 ginna hai.

**Shapes compare karne ho to symbols nahi, repeats ke beech ki dooriyan hash karo.**
