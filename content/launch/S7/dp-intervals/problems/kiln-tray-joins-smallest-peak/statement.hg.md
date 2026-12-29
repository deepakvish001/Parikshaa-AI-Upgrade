Block ki row ko ek block aise banao ki sabse mehnga single step jitna ho sake utna sasta ho.

`n` block ek row me hain, jo `n + 1` numbers se bataye gaye hain: block `i` ka left face `p[i-1]` aur right face `p[i]` hai. Padosi block ek hi size ke face se chipakte hain.

- Ek firing **do padosi block** ko ek bana deti hai. Agar faces `a | b` aur `b | c` hain, to firing ko `a × b × c` heat chahiye, aur naye block ke faces `a` aur `c` hote hain.
- Poore din ke liye ek hi heat setting hoti hai. Har firing ki zaroorat us setting se **zyada nahi** honi chahiye.

**Sabse chhoti setting return karo jisse saare block ek ban sakein.** Firings ka order tum chunte ho.

Function `lowestHeat(p)` likho (Python aur C me: `lowest_heat`) jo ye lautaye.
