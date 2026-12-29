**Print the length of the longest block of consecutive readings where each differs from the one before by at most `d`.**

The readings are a shop's balance in paise, and can be **below zero**. The block needs `|a_i − a_(i−1)| ≤ d` for every neighbour pair inside it. A fall counts the same as a rise: 500 to 480 is a change of 20. One reading alone is a block of length 1.

Readings can be as big as `10^9` or as small as `−10^9`, so one change can be `2·10^9`.

The starter gives only the skeleton: you write the reading, solving and printing.
