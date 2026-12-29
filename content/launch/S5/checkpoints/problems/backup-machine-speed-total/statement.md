Add up the second largest speed of every block of machines.

`n` machines stand in a line, and machine `i` has a speed `v`. A **block** is two or more machines next to each other. Its **backup speed** is the second value when its speeds are written from largest to smallest: for 8, 3, 8 it is 8, and for 8, 3, 5 it is 5.

**Return the sum of the backup speeds of all blocks.**

Write the function `backupTotal(speed)` (in Python and C: `backup_total`).
