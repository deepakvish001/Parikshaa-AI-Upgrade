## Samasya

**Word ke letters ke saare alag arrangements me uski position nikaalo, ek prime se modulo karke.**

```text
Input   Output
dcab    23
```

`dcab` me `a`, `b` ya `c` se shuru hone wale codes pehle aate hain: 3 · 6 = 18. Phir `da` aur `db` wale 4 aur. To position 23 hai.

## Samasya samjho

- Barabar letters se naye codes nahi bante: do ko aapas me badalne se kuch nahi badalta.
- Position 1 se shuru hoti hai, to wo word se pehle wale codes ki ginti plus 1 hai.
- Sirf jawab prime se reduce hota hai; asli list bahut lambi ho sakti hai.

> **Note:** 100000 letters ke arrangements likhe nahi ja sakte, to unhe ginna padega.

## Hal tak pahuncho

### Example 1: ek chhota word jisme ek letter repeat hota hai

`baca` lo. Iske letters ke 12 arrangements hain. Jagah 1 par `b` se chhote do letters hain, to 12 · 2 / 4 = 6 jodo. Ab `a`, `c`, `a` bache jinke 3 arrangements hain. Jagah 2 par `a` hai, to 0 judta hai aur 2 arrangements bachte hain. Jagah 3 par `c` hai jisse ek letter chhota hai, to 2 · 1 / 2 = 1 jodo. Position 1 + 6 + 1 = 8 hai.

**Kyun ye example?** Isse dikhta hai ki har jagah sirf wahan chhote letter wale codes judte hain.

### Brute force

Saare arrangements banao, duplicates hatao, sort karke dhundo. 12 alag letters par hi 479001600 codes ho jaate hain.

### Optimal

`W` bache letters ke alag arrangements ki ginti ho aur `L` bache letters. `c` baar aane wale letter se shuru hone wala hissa `W · c / L` hai. To har jagah `W · smaller / L` jodo, jahan `smaller` chhote letters ki copies gin raha hai. Phir asli letter ke liye `W = W · c / L` karo. Prime har `L` se bada hai, to `L` se bhaag dena uske inverse se guna karna hai, aur `n` tak ke saare inverses ek loop me ban jaate hain. Har jagah par 26 steps.

## Code likho

Input padho, `wordRank` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-shelf-code-word-rank-run]]

Time complexity O(26 · n) hai aur extra space O(n) hai.

Aam galti: Har chhote letter ke liye `(L - 1)!` lagana. Ye barabar letters ko alag ginta hai.

**Rank matlab pehle chhoti choice lekar alag hone wali saari cheezon ki ginti.**
