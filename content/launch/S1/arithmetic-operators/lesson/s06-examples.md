**Example 1: seconds to hours, minutes and seconds.** A metro trip took 3725 seconds. One hour is 3600 seconds, so `hours = 3725 / 3600 = 1`. What is left over after the full hours is `3725 % 3600 = 125` seconds, which is `125 / 60 = 2` minutes. The seconds are `3725 % 60 = 5`. Output: `1 2 5`. Check: 1 × 3600 + 2 × 60 + 5 = 3725.

**Example 2: the last digit and the rest.** For 4729, `n % 10` is 9 and `n / 10` is 472. Splitting a number this way is the heart of the digit chapter later in S1.

**Example 3: precedence.** Four lines, four rules: `*` before `+` gives 14; brackets first give 20; same level left to right gives 3 and 50. Predict each line before you run the program.

**Example 4** (in the shortcuts section) and **Example 5** (in the dry run) are next to the ideas they show.
