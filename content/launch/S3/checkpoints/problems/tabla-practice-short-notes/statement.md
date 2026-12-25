Farhan writes down a tabla practice as a string `s`, one lowercase letter for each beat. To save paper he follows one rule. Look at each **block**: a longest stretch of the same letter next to each other.

- A block of **3 or more** letters is written as the letter followed by the length of the block.
- A block of 1 or 2 letters is written as it is.

For example, `dddhtt` becomes `d3htt`.

**Print the string that Farhan writes.**

Write the function `writeShort(s)` (in Python and C: `write_short`) that returns it.
