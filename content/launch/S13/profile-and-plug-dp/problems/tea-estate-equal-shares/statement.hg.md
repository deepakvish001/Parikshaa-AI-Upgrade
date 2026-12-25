Munnar me ek chai ka bagaan `n` rows aur `m` columns ka grid hai. Har cell chai ki **kyaari** (`.`) hai ya **chattaan** (`#`). Ek parivaar saari kyaariyon ko hisson me baantna chahta hai.

- Har kyaari theek ek hisse me hai.
- Har hisse me theek `k` kyaariyan hain.
- Har hissa **connected** hai: uske andar tum kisi bhi kyaari se kisi bhi doosri tak usi hisse ki un kyaariyon se ja sakte ho jo row me ya column me side by side hain.

Jo do kyaariyan side by side hain aur alag hisson me hain, unke beech fence banani padti hai. Aisi har jagah ka apna fence ka daam hai. Chattaan ke paas ya bagaan ke kinaare par fence nahi chahiye.

**Fences ka sabse kam total daam batao.** Agar bagaan aise nahi bant sakta, to jawab `-1` hai.

Function `fenceCost(n, m, k, estate, right, down)` likho (Python aur C me: `fence_cost`) jo ye daam lautaye. `right[i][j]` cells `(i, j)` aur `(i, j + 1)` ke beech fence ka daam hai, aur `down[i][j]` cells `(i, j)` aur `(i + 1, j)` ke beech ka. Chattaan ke paas ke daam bhi diye hain, par wo kabhi nahi lagte.
