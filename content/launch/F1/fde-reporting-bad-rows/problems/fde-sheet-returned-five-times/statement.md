**Write `row_faults(row)`**: check one row of an enrolment sheet and list **every** fault in it, not only the first.

A headmistress has sent the same sheet five times, because the upload page named only **one** fault each time.

`row` is a dict with the cells `name`, `class`, `age` and `phone`. A cell is a text or `None`, and may be absent.

| Cell | Fault | When |
|---|---|---|
| `name` | `no name` | the cell is empty |
| `class` | `no class` | the cell is empty |
| `class` | `class not 1 to 12` | it is filled, but is not a whole number from 1 to 12 |
| `age` | `no age` | the cell is empty |
| `age` | `age not a number` | it is filled, but is not a whole number |
| `phone` | `no phone` | the cell is empty |
| `phone` | `phone not 10 digits` | it is filled, but is not exactly 10 digits |
| both | `age does not fit class` | class and age have no fault of their own, and the age is less than class + 4 or more than class + 8 |

- Spaces at the start and end of a cell do not count. A cell that is `None`, absent, or only spaces is empty.
- A whole number has only the digits `0` to `9`: `07` is 7, but `7.0`, `-7` and `VII` are not whole numbers.

**Return the list of faults** in the order of the table. A good row gives an empty list.
