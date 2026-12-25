Sister Mary works in a hospital lab. Every bottle there has a label with a chemical formula, and she needs the number of atoms of each element in it.

The formula is made of these parts:
- An **element name**: one capital letter, then up to two small letters, such as `O`, `Na` or `Uue`.
- A **count**: a number written right after an element name. No number means `1`.
- A **group**: a part inside round brackets `( )`, which may hold elements and more groups. A number right after the closing bracket multiplies everything inside the group. No number means `1`.

**Print every element of the formula with its total number of atoms, in alphabetical order of the names.** Alphabetical order is dictionary order, so `C` comes before `Ca`, and `Ca` before `Cl`. The same element may appear in many places; add all of them.

Write the function `atomCounts(formula)` (in Python and C: `atom_counts`). The starter shows what it returns in your language.
