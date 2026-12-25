On shooting day, `n` actors become ready at times `a`, and there are `m` planned camera starts at times `b`. Both lists are in non-decreasing order.

A shot pairs one actor with one camera start. The start must not be earlier than the actor's ready time, and the actor waits at most `w` minutes: `a ≤ b ≤ a + w`. Each actor and each start is used at most once.

**Write the function `int countShots(const int *a, const int *aEnd, const int *b, const int *bEnd, int w)`** that returns the largest number of shots. The actors are the values from `a` up to, not including, `aEnd`; the same for `b` and `bEnd`.

The program around it reads the lists and prints your answer.
