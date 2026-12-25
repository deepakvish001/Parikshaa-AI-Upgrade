The guest house of a tea estate offers `k` kinds of tea, numbered `1` to `k`, and has `c` kettles. Every kettle holds one kind, and all kettles hold different kinds. Guests come one after another, and each guest asks for one kind.

- If a kettle holds this kind, the guest is served at once.
- If not, one kettle is emptied and this kind is brewed in it. This is one **brew**. The new kind stays in the kettle, and all other kettles stay as they are.

Before the first guest the kettles hold the kinds `1, 2, ..., c`. Kind `1` was served most recently, then kind `2`, and so on; kind `c` was served longest ago.

Kaveri always follows a **habit**: when she must brew, she empties the kettle whose kind was served longest ago. The **best plan** starts with the same kettles, but it knows the whole list of guests before the first guest comes. It chooses the kettle to empty each time so that the number of brews is as small as possible.

There are `k^n` lists of wishes for `n` guests. **Count the lists for which Kaveri's habit makes exactly `d` more brews than the best plan.** Give the count modulo `998244353`.

Write the function `extraBrews(k, c, n, d)` (in Python and C: `extra_brews`) that returns this count.
