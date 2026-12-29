Write three public children of `Member`, one per school club, each overriding its two functions.

The class `Member` is written, with the virtual functions `string club() const` and `int credits(int hours) const` (credits for hours spent in a week).

| class | `club()` | `credits(hours)` |
|---|---|---|
| `Sports` | `sports` | `3 * hours` |
| `Music` | `music` | `2 * hours`, and `5` more when `hours` is `4` or above |
| `Monitor` | `monitor` | always `10`, but `0` when `hours` is `0` |

The program keeps all members in one list of `Member*`. Each question names a member and some hours, and the program calls the two functions through the pointer.
