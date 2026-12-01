**Example 5: notes for an amount.** A cashier pays 1780 rupees with as many 500 notes as possible, then as many 100 notes as possible, and tells you what is left. The pattern is: **count with `/`, keep the rest with `%`**, and repeat with the next note.

| After | amount | fives | hundreds | printed |
|---|---|---|---|---|
| read | 1780 | – | – | – |
| `fives = amount / 500` | 1780 | 3 | – | – |
| `amount = amount % 500` | 280 | 3 | – | – |
| `hundreds = amount / 100` | 280 | 3 | 2 | – |
| `amount = amount % 100` | 80 | 3 | 2 | – |
| print | 80 | 3 | 2 | `3 2 80` |

Check: 3 × 500 + 2 × 100 + 80 = 1780. Notice that `amount` changes in the middle: after the first `%`, the box holds only what is left.
