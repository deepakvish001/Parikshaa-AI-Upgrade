A railway workshop hangs tools on a tree-shaped rack. Each hook has a stamped number. The rule: below every hook, all numbers on the left are smaller and all on the right are larger, so no two are equal.

Someone may have stamped **one** hook wrongly, and the rule may now be broken. A hook is a **suspect** if changing only its number to some whole number from `1` to `10^9` makes the whole rack obey the rule. Hooks cannot be moved.

**Find how many suspects there are and the smallest node number among them.**

Write the function `suspects(n, val, left, right)` that returns these two numbers.
