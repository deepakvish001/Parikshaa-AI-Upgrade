For sports day, students of a school give their names at one desk as they arrive. Each entry is a pair `(name, house)`. The teacher wants one list per house.

**Write the function `group_by_house(entries)`.** It takes a list of pairs and returns a dictionary from a house to the list of names in that house.

- The houses in the dictionary are in the order in which each house **first** appears.
- The names inside a house are in the order they arrived.
- A name given twice for the same house is listed only once, at its first place. The same name in two houses is listed in both.
- Do not change the list `entries`.

The program around the function is written for you. It prints one line for every house: the house, the number of names, then the names.
