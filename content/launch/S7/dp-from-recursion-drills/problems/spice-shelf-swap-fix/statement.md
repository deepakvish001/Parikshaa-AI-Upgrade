Turn the row of jars `s` into the row `t` at the smallest total cost.

- Each jar is a lowercase letter.
- **Add** a jar anywhere, for `p` rupees.
- **Remove** any jar, for `q` rupees.
- **Swap** two neighbouring jars, for `w` rupees. After a swap these two are not touched again: nothing is put between them, and they are not moved or removed.
- One jar cannot be changed into another.

**Return the smallest total cost.**

Write the function `shelfCost(s, t, p, q, w)` (in Python and C: `shelf_cost`).
