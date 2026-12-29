**Of the `k^n` lists of wishes for `n` guests, count those for which Kaveri's habit makes exactly `d` more brews than the best plan.** Give the count modulo `998244353`.

- There are `k` kinds of tea, numbered `1` to `k`, and `c` kettles. Every kettle holds one kind, and all kettles hold different kinds. Each guest asks for one kind.
- If a kettle holds this kind, the guest is served at once. If not, one kettle is emptied and this kind is brewed in it. This is one **brew**. All other kettles stay as they are.
- Before the first guest the kettles hold the kinds `1, 2, ..., c`. Kind `1` was served most recently, then kind `2`, and so on; kind `c` was served longest ago.
- Kaveri follows a **habit**: when a brew is needed, empty the kettle whose kind was served longest ago.
- The **best plan** starts with the same kettles, knows the whole list in advance, and chooses the kettle to empty so that the number of brews is as small as possible.

Write the function `extraBrews(k, c, n, d)` (in Python and C: `extra_brews`) that returns this count.
