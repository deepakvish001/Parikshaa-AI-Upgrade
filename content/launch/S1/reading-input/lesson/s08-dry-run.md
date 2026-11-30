**Example 5: a number, then a line.** A metro display reads a gate number on the first line and a station name with spaces on the second. The input is `3`, then `Green Park Metro`. Follow the reading finger in the slider.

| After | gate | station | where the finger is |
|---|---|---|---|
| `cin >> gate` | 3 | – | just before the newline after 3 |
| `cin >> ws` | 3 | – | at the `G` of Green |
| `getline` | 3 | `Green Park Metro` | after the second line |
| print | 3 | `Green Park Metro` | – |

Without `ws`, the C++ program prints `Gate 3: ` with nothing after it, because `getline` read the empty rest of line 1. Java's `In` gives the next line directly.
