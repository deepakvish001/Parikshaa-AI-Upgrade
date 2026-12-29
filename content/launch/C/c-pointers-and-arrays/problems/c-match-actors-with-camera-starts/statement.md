**Write the function `int countShots(const int *a, const int *aEnd, const int *b, const int *bEnd, int w)`.** It returns the largest number of pairs of one actor's ready time `a` and one camera start `b`.

The start must not be earlier than the ready time, and the actor waits at most `w` minutes: `a ≤ b ≤ a + w`. Each actor and each start is used at most once. There are `n` ready times and `m` starts, both lists in non-decreasing order.

The actors are the values from `a` up to, not including, `aEnd`; the same for `b` and `bEnd`. The program around the function reads the lists and prints your answer.
