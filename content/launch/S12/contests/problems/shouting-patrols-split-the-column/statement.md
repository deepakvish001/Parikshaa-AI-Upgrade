**Cut a column of `n` scouts into exactly `k` groups so that the total noise is as small as possible, and print that total.**

- Scout `i` belongs to patrol `patrol[i]`.
- Each group is a block of neighbouring scouts, and no group is empty.
- Every pair of scouts of the same patrol in the same group, at positions `i < j`, makes noise `j - i`.
- Pairs of different patrols, or in different groups, make no noise.

Write the function `leastNoise(n, k, patrol)` (in Python and C: `least_noise`).
