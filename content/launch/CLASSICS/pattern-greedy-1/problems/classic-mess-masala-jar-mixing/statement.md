Decide whether mixing jars can give exactly a target of three strength levels. There are `n` jars of masala paste, each with three levels: **salt**, **chilli** and **sour**.

Mixing two jars gives a new paste that takes, in each of the three places, the **larger** of the two levels. For example, mixing `(2, 7, 1)` and `(5, 3, 1)` gives `(5, 7, 1)`. You may mix as many times as needed, with any jars, including pastes made earlier, and may also use one jar alone.

**Can you end up with a paste whose levels are exactly the target `(x, y, z)`?**

Write the function `canReach(jars, target)` (in Python and C: `can_reach`) that returns true or false.
