Kabir is on a school trek in Himachal. The trail has `n` camps in a line, numbered from 0. Camp `i` is at height `h[i]` metres. Kabir starts at camp 0 and walks camp by camp, always to the next one.

Going **down** or staying level costs nothing. Going **up** from camp `i` to camp `i + 1` is a climb of `d = h[i + 1] - h[i]` metres, and Kabir must pay for it in one of two ways:

- use **one fixed rope**: the climb then costs no energy, but each rope can be used only once, and he has `k` ropes;
- or spend **`d` units of energy** from his chikki bars, which give `E` units in total.

He can choose for each climb, and he does not have to decide in advance. **For each trek, print the index of the farthest camp Kabir can reach.** If he can reach the last camp, print `n - 1`.

A climb he cannot pay for stops him: he stays at the camp before it. He never skips a camp.

There are `t` treks (test cases). Write the function `farthestCamp(h, k, E)` (in Python and C: `farthest_camp`) that returns the answer for one trek. The total energy can reach `10^14`, more than a 32-bit integer holds.
