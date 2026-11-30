The starter for this task computes the cost of tiles for a hall: `tiles × price`, where each is up to 10^6. It reads both values correctly, and it passes the sample. It fails on big hidden tests.

1. Work out the largest possible answer from the constraints.
2. Find the line where the overflow happens.
3. Fix it with the cast in the right place, and keep the variables `int`.

Then write in your mistake diary: what happened (WA on big tests), why (int × int overflowed before going into the long long box), and what to check next time (the largest result, before coding).
