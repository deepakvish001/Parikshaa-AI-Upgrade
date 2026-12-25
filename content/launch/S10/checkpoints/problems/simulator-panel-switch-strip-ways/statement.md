A flight simulator has a panel of `n` lamps in a row, numbered `1` to `n`. All lamps start **off**. There are `m` switches. Switch `i` is wired to a strip: flipping it changes every lamp from `l` to `r` (off becomes on, on becomes off).

For an emergency drill the instructor wants a given pattern `target`, a string of `0` (off) and `1` (on). The cadet picks a **set** of switches and flips each picked switch once. The order does not matter.

**Count the sets of switches that leave the panel exactly in the pattern `target`.** Two sets are different if some switch is in one and not in the other. Two switches with the same strip are still different switches.

The count can be huge, so give it modulo `10^9 + 7`. If no set works, the count is `0`.

Write the function `countChoices(target, switches)` (in Python and C: `count_choices`) that returns it.
