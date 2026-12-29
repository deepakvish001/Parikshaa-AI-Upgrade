`0` aur `C` ke beech rehne wale range changes ke saath, range ka sabse kam aur sabse zyada charge batao.

`n` batteries ek line me hain. Har ek `0` se `C` units rakhti hai, aur battery `i` `charge[i]` se shuru hoti hai. `q` lines hain:

- `1 l r x`: `l` se `r` ki har battery ko `x` units milte hain. `x` negative ho to `-x` units nikaale jaate hain. Battery kabhi `C` se upar ya `0` se neeche nahi jaati: extra units gaye, aur khaali battery aur kuch nahi deti.
- `2 l r`: batteries `l` se `r` me **sabse kam** aur **sabse zyada** charge batao.

**Type 2 ki har line ka jawab do.**

Function `bankLevels(n, C, charge, ops)` likho (Python aur C me: `bank_levels`) jo har check ka pair (lowest, highest) lautaye.
