**Example 4: floor and ceil with integers.** Input `130 40`. Follow the slider. The key step is **add**: adding `seats - 1` = 39 lifts 130 to 169, which crosses 160 (the 4th multiple of 40), so the division gives 4.

| After | students | seats | full | buses |
|---|---|---|---|---|
| read | 130 | 40 | – | – |
| `full = students / seats` | 130 | 40 | 3 | – |
| `students + seats - 1` | 130 | 40 | 3 | (169) |
| `buses = 169 / 40` | 130 | 40 | 3 | 4 |

Now run it on `120 40`: the add step gives 159, which does not reach 160, so `buses` is 3, the same as `full`. That is exactly right: no student is left over.
