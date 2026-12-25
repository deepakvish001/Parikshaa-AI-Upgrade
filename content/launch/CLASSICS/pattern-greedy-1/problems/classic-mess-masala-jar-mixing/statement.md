The hostel mess has `n` jars of masala paste. Each jar has three strength levels: **salt**, **chilli** and **sour**.

The cook can mix two jars. The new paste takes, in each of the three places, the **larger** of the two levels. For example, mixing `(2, 7, 1)` and `(5, 3, 1)` gives `(5, 7, 1)`. The cook may mix as many times as needed, with any jars, including pastes made earlier, and may also use one jar alone.

**Can the cook end up with a paste whose levels are exactly the target `(x, y, z)`?**

Write the function `canReach(jars, target)` (in Python and C: `can_reach`) that returns true or false.
