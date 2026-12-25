Ek solar gaon me `n` batteries ek line me hain. Har battery `0` se `C` units tak rakh sakti hai, aur battery `i` `charge[i]` units se shuru hoti hai. Din ke log me `q` lines hain:

- `1 l r x`: `l` se `r` tak har battery ko `x` units milti hain. `x` negative ho to `-x` units nikaali jaati hain. Battery kabhi `C` se upar ya `0` se neeche nahi jaati: extra units barbaad ho jaati hain, aur khaali battery aur kuch nahi deti.
- `2 l r`: technician batteries `l` se `r` check karta hai. Unme **sabse kam** aur **sabse zyada** charge batao.

**Type 2 ki har line ka jawab do.**

Function `bankLevels(n, C, charge, ops)` likho (Python aur C me: `bank_levels`) jo har check ke liye ek pair (sabse kam, sabse zyada) lautaye.
