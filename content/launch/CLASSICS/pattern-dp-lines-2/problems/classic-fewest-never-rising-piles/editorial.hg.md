## Samasya

**Aane ke order me bharte hue sabse kam piles batao jinme heights kabhi na badhein.**

```text
Input       Output
5           3
3 5 4 6 2
```

Kitaabein 3, 4 aur 6 isi order me aati hain, har ek pehli se lambi, to kam se kam 3 piles chahiye. Piles (3, 2), (5, 4), (6) dikhati hain ki 3 kaafi hain.

## Samasya samjho

- `h[i]` `i`-vi aane wali kitaab ki height hai.
- Har pile sequence ka aisa hissa hai jo kabhi badhta nahi.
- Barabar height upar rakhi ja sakti hai.

> **Note:** Do kitaabein jinme baad wali lambi hai, kabhi ek pile me nahi ho sakti.

## Hal tak pahuncho

### Example 1: sahi pile chunna

2, 9, 1, 5 lo. 2 ek pile kholta hai aur 9 doosri. 1 dono par ja sakta hai; use chhoti top 2 par rakho. Phir 5, 9 par baith jaata hai. Do piles. Agar 1 ko 9 par rakhte, to 5 ko teesri pile chahiye hoti.

**Kyun ye example?** Isse dikhta hai ki fit hone wali sabse chhoti top hi sahi kyun hai.

### Brute force

Har kitaab ke liye har allowed pile aur nayi pile try karo. Tareeke bahut tezi se badhte hain, to ye darjan bhar kitaabon tak hi chalta hai.

### Optimal

Har kitaab ko sabse chhoti aisi top par rakho jo usse chhoti na ho; koi na ho tabhi nayi pile kholo. Tops sorted rehti hain, to binary search jagah dhoond leta hai. Ye sabse kam kyun hai? Har nayi pile ke saath strictly rising kitaabon ki ek chain banti hai, har pehli pile se ek. Un sabko alag piles chahiye, to koi plan isse behtar nahi. Ginti longest strictly rising subsequence ke barabar hai.

## Code likho

Input padho, `minPiles` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-fewest-never-rising-pi-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: barabar heights ko rising maanna, jisse bekaar ki pile khulti hai.

**Never-rising chains ka sabse chhota cover, sabse lambi rising chain jitna hota hai.**
