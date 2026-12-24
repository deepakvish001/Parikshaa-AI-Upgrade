## Samasya

**Poori families ke saath do lawns par sabse zyada log bithao, aur unme sabse kam families.**

```text
Input       Output
5 7 5       12 3
4 3 5 2 2
```

4 aur 3 wali families 7 kursi ka garden bharti hain, aur 5 wali family terrace.

## Samasya samjho

- Har family garden, terrace ya ghar jaati hai.
- Dono lawns ki kursiyan alag limits hain.
- Barabari kam families se tay hoti hai.

> **Note:** Dono lawns ko jod dena galat jawab deta hai.

## Hal tak pahuncho

### Example 1: mana wala batwara

4 aur 4 ke lawns aur families 3, 3, 2 lo. 8 ke ek lawn me families 3, 3, 2 teeno aa jaati, par har lawn me sirf ek 3 aati hai aur uske saath kuch fit nahi hota. To jawab 6 log hai.

**Kyun ye example?** Isse dikhta hai ki do alag limits kyun track karni padti hain.

### Brute force

Families rakhne ke saare 3^n tareeke try karo. 100 families par ye pahunch se bahar hai.

### Optimal

`fam[a][b]` maano theek a kursiyan garden par aur b terrace par bharne wali kam se kam families, namumkin par badi value. `fam[0][0] = 0` se shuru karo. x size wali har family ke liye a aur b ko bade se chhote chalo aur `fam[a][b]` ko `fam[a - x][b] + 1` ya `fam[a][b - x] + 1` se behtar karo. Neeche ki taraf chalne se family do baar nahi lagti. Ant me ban sakne wali jodiyon me sabse bada a + b lo, phir sabse kam ginti. Kaam n guna A guna B, karib bees lakh.

## Code likho

Input padho, `seatGuests` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:reception-two-lawns-families-run]]

Time complexity O(n · A · B) hai aur extra space O(A · B) hai.

Aam galti: upar ki taraf chalna, jisse ek family kai baar baith jaati hai.

**Do limits matlab state me do numbers.**
