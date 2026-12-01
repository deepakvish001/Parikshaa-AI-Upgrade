**Example 5: a half ticket.** Input `8 120`. Follow the slider and watch the **check** frame: that is where the program chooses the path.

| After | age | price | pay | condition |
|---|---|---|---|---|
| read | 8 | 120 | – | – |
| `pay = price` | 8 | 120 | 120 | – |
| `age < 12` | 8 | 120 | 120 | true |
| `pay = price / 2` | 8 | 120 | 60 | – |
| print | 8 | 120 | 60 | – |

Now dry-run it yourself for `12 120`. Is 12 < 12? No, so the block is skipped and 120 is printed. If the rule had said "12 or younger", the condition would be `age <= 12`.
