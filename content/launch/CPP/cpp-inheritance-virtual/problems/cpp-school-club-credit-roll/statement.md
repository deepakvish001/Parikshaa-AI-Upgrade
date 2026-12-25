A school gives activity credits for hours spent in a week. The class `Member` is written for you, with the virtual functions `string club() const` and `int credits(int hours) const`.

**Write three public children of `Member`**, each overriding both functions:

| class | `club()` | `credits(hours)` |
|---|---|---|
| `Sports` | `sports` | `3 * hours` |
| `Music` | `music` | `2 * hours`, and `5` more when `hours` is `4` or above |
| `Monitor` | `monitor` | always `10`, but `0` when `hours` is `0` |

The program keeps all members in one list of `Member*`. Each question names a member and some hours, and the program calls the two functions through the pointer.
