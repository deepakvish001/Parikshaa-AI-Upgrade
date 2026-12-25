A shell seller on an island has one long necklace. It is a string `s` of lowercase letters, one letter for each shell.

A buyer may ask to make it shorter. In one step the seller takes out **two neighbouring shells of the same kind** (two equal letters next to each other) and ties the two ends together. So two other shells may now become neighbours. The buyer can stop after any number of steps, also after none.

**Count the different necklaces that can be left at the end, modulo `10^9 + 7`.** Two necklaces are the same if they are equal as strings. If all shells can be removed, the empty necklace counts too.

Write the function `countNecklaces(s)` (in Python and C: `count_necklaces`) that returns this count.
