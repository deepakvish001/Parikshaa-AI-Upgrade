**Roads ka sabse kam kul daam batao jisse har group me jars ki ginti even ho, ya `-1`.** Farm me `m` huts ki `n` rows hain; hut `(i, j)` me `jars[i][j]` jars.

Row ya column me bagal wale huts ke beech road ban sakti hai, har ek ka apna daam; kuch ban hi nahi sakti. Bani roads se jude huts ek **group** hain; bina road wali hut apna group.

`roadCost(n, m, jars, right, down)` likho (Python aur C me: `road_cost`) jo ye daam lautaye. `right[i][j]` `(i, j)` aur `(i, j + 1)` ke beech ki road ka daam, `down[i][j]` `(i, j)` aur `(i + 1, j)` ke beech ka, aur `-1` matlab ye road nahi ban sakti.
