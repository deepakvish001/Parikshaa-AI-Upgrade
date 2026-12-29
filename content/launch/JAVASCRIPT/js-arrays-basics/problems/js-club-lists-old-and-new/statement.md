**Write `join(clubs, c, name)`.** It returns a new register in which `name` is added at the end of club `c` (clubs are numbered from `1`).

`clubs` is an array of `t` arrays, one list of names for each club. The register that you got, and every list inside it, must stay as they were, because **every** old copy is kept.

The program around your function is written for you. The first register has version `0`. `add v c name` calls your function on version `v`, stores the result as the next version, and prints club `c` of it. `show v c` prints club `c` of version `v`.
