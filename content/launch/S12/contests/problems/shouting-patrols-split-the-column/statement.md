`n` scouts walk in one long column on a jungle safari. Scout `i` belongs to patrol `patrol[i]`. The leader cuts the column into exactly `k` groups. Each group is a block of neighbouring scouts, and no group is empty.

Scouts of the same patrol who are in the same group keep shouting to each other. For every such pair, at positions `i < j`, the noise is `j - i`. Pairs of different patrols, or in different groups, make no noise.

**Cut the column so that the total noise is as small as possible, and print that total.**

Write the function `leastNoise(n, k, patrol)` (in Python and C: `least_noise`).
