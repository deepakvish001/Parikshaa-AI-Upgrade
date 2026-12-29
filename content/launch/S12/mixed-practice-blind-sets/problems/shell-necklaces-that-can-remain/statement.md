**Count the different necklaces that can be left at the end, modulo `10^9 + 7`.**

- A necklace is a string `s` of lowercase letters, one letter for each shell.
- In one step you take out **two neighbouring shells of the same kind** (two equal letters next to each other) and tie the two ends together. So two other shells may now become neighbours.
- You can stop after any number of steps, also after none.
- Two necklaces are the same if they are equal as strings.
- If all shells can be removed, the empty necklace counts too.

Write the function `countNecklaces(s)` (in Python and C: `count_necklaces`) that returns this count.
