**Count how many scores after the first are strictly bigger than the first.**

The first score is Kabir's, then come the other players' scores in playing order. A score equal to Kabir's is a tie and does not beat him.

Write the function `countBeatsFirst(a)`. It gets the array `a`, with Kabir's score in box 0, and returns how many later scores are strictly bigger than `a[0]`. The surrounding program prints it.

There is always at least 1 score. If Kabir is the only player, or nobody beats him, the answer is 0.
