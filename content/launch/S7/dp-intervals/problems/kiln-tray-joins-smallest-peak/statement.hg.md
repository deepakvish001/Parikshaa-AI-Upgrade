Ek eent bhatti par `n` mitti ke block ek row me rakhe hain. Har block ka ek left face aur ek right face hai. Padosi block ek hi size ke face se chipakte hain. Isliye row `n + 1` numbers se batayi jaati hai: block `i` ka left face `p[i-1]` aur right face `p[i]` hai.

Ek firing **do padosi block** ko ek bana deti hai. Agar faces `a | b` aur `b | c` hain, to firing ko `a × b × c` heat chahiye, aur naye block ke faces `a` aur `c` hote hain.

Bhatti me poore din ke liye ek hi heat setting hoti hai. Har firing ki zaroorat us setting se **zyada nahi** honi chahiye.

**Sabse chhoti setting batao jisse saare block ek ban sakein.** Firings ka kram tum chunte ho.

Function `lowestHeat(p)` likho (Python aur C me: `lowest_heat`) jo ye lautaye.
