**Udaharan 5: rakam ke liye note.** Cashier 1780 rupaye pehle jitne ho sakein utne 500 ke note se, phir jitne ho sakein utne 100 ke note se deta hai, aur batata hai kya bacha. Pattern hai: **`/` se gino, `%` se bacha hua rakho**, aur agle note ke saath dohraao.

| Iske baad | amount | fives | hundreds | chhapa |
|---|---|---|---|---|
| read | 1780 | – | – | – |
| `fives = amount / 500` | 1780 | 3 | – | – |
| `amount = amount % 500` | 280 | 3 | – | – |
| `hundreds = amount / 100` | 280 | 3 | 2 | – |
| `amount = amount % 100` | 80 | 3 | 2 | – |
| print | 80 | 3 | 2 | `3 2 80` |

Jaancho: 3 × 500 + 2 × 100 + 80 = 1780. Dhyaan do ki `amount` beech me badalta hai: pehle `%` ke baad dabbe me sirf bacha hua hai.
