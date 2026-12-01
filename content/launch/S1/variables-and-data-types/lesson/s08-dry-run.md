**Example 5: swap with a temp box.** The input is `5 8`. Follow the slider and watch which boxes change at each step.

| After | left | right | temp | printed |
|---|---|---|---|---|
| read | 5 | 8 | – | – |
| `temp = left` | 5 | 8 | 5 | – |
| `left = right` | 8 | 8 | 5 | – |
| `right = temp` | 8 | 5 | 5 | – |
| print | 8 | 5 | 5 | `8 5` |

Look at the third row: for a moment both `left` and `right` hold 8. That is the moment the wrong 2-step swap loses the 5. `temp` is what saves it.
