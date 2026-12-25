`n` camels walk in one line, and each wears a bell. The sound of the bell of camel `i` is the letter `s_i`. When the line passes a well, the people hear the word `s` of all bells from the first camel to the last.

At this oasis some camels stay behind to rest. They always stand next to each other in the line: the camels `l, l + 1, ..., r` leave, with `1 ≤ l ≤ r ≤ n`, and at least one camel must go on. The others close the gap and keep their order.

The caravan now sounds **rhythmic** if the word of the camels that go on is some shorter word said two or more times in a row, like `abab` or `ccc`.

**Count the pairs `(l, r)` after which the caravan sounds rhythmic.** Two different pairs count as two, even if the same word is left.

Write the function `countCuts(s)` (in Python and C: `count_cuts`; in C it also gets the length `n`) that returns this count.
