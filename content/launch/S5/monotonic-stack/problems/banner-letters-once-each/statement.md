For the annual fest of DPS Bhopal, the art club painted a long banner of small letters, `s`. After the fest they want to reuse it: from the banner they will cut out some letters, **keeping their left-to-right order**, and glue them in a row as the code of their food stall.

The code must contain **every letter that appears in the banner, exactly once**. Among all such codes, the club wants the one that comes **first in dictionary order**.

**For each banner, print that code.**

Write the function `stallCode(s)` (in Python: `stall_code`, in C: `stall_code(s, out)`, which writes the code into `out`) that returns the code of one banner. The cut-out letters must keep their order in the banner; you cannot rearrange them. Trying every way to cut is far too slow for a banner of `2 · 10^5` letters.
