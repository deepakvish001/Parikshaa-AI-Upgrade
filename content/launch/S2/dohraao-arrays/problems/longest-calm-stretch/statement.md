Farhan runs a medical shop in Indore. His payment app writes down the shop's **balance** every few minutes, in paise. The balance can go **below zero** when he pays a supplier before the day's sales come in.

Farhan calls a change **calm** when the balance moves by **at most `d` paise**, up or down. A **calm stretch** is a block of readings **in a row** where every reading differs from the one just before it by at most `d`. In other words, `|a_i − a_(i−1)| ≤ d` for every neighbour pair inside the block. One reading alone is a calm stretch of length 1.

**Print the length of the longest calm stretch.**

A fall counts the same as a rise: going from 500 to 480 is a change of 20. Readings can be as big as `10^9` or as small as `−10^9`, so one change can be as big as `2·10^9`.

The starter code gives only the skeleton. You write the reading, the solving and the printing.
