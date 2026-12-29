Group students' names by school house.

**Write the function `group_by_house(entries)`.** It takes a list of pairs `(name, house)`, in arrival order, and returns a dictionary from a house to the list of names in that house.

- The houses in the dictionary are in the order in which each house **first** appears.
- The names inside a house are in the order they arrived.
- A name given twice for the same house is listed only once, at its first place. The same name in two houses is listed in both.
- Do not change the list `entries`.

The program around the function prints one line for every house: the house, the number of names, then the names.
