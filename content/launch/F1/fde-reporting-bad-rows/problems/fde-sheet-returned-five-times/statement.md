A district office collects enrolment sheets from its schools. The headmistress of one school has sent the same sheet five times. Each time the upload page named **one** fault, she mended it, and the next upload named the next one. She is angry, and she is right.

**Write `row_faults(row)`.** `row` is a dict with the cells `name`, `class`, `age` and `phone`. A cell is a text or `None`, and a cell may be absent from the dict. Return a list with **every** fault of the row, in the order of this table:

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

- Spaces at the start and end of a cell do not count. A cell that is `None`, absent, or holds only spaces is empty.
- A whole number is written with the digits `0` to `9` and nothing else: `07` is 7, but `7.0`, `-7` and `VII` are not whole numbers.
- A good row gives an empty list.
