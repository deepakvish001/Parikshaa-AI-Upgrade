A ticket number can be torn between two neighbouring digits into a **left piece** and a **right piece**. Both pieces must have at least one digit. A ticket is **tearable** if for **at least one** place of tearing, the sum of the digits on the left is equal to the sum of the digits on the right.

For example, `11204` is tearable: `112 | 04` gives 4 and 4.

**Count the tearable tickets from `lo` to `hi`.** A ticket that can be torn in several good places is counted once.

Write the function `tearable(lo, hi)` that returns this count.
