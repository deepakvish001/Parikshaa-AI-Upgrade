An animal hospital reads the microchip of a pet with a hand scanner. The chip holds the word `p`. A swipe rarely reads the whole chip. A swipe from the left records some **beginning** of `p`, and a swipe from the right records some **ending** of `p`. In both cases the letters are recorded in their normal order, at least one letter is recorded, and the whole word is possible too.

The scanner writes all swipes one after another into one string `t`, with nothing between them. Nobody knows where one swipe stopped and the next one began.

A **reading** of `t` is a way to cut it into pieces so that every piece is a beginning of `p` or an ending of `p`. Two readings are different if their sets of cut places are different. A piece that is both a beginning and an ending does not make two readings.

**Count the readings of `t`, modulo `1000000007`.**

Write the function `countCuts(p, t)` (in Python and C: `count_cuts`).
