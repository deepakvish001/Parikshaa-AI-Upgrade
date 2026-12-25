A factory in Surat has `n` machines standing in one line. Machine `i` has a speed `v`.

The manager can hire out any **block**: two or more machines that stand next to each other. In a block, the **backup speed** is the second value when the speeds of the block are written from largest to smallest. So in a block with speeds 8, 3, 8 the backup speed is 8, and in 8, 3, 5 it is 5.

**Add up the backup speeds of all blocks.**

Write the function `backupTotal(speed)` (in Python and C: `backup_total`).
