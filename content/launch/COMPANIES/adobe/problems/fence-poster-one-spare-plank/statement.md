Find the largest rectangle that fits in a row of planks when one plank may be swapped for a spare. There are `n` planks side by side, each 1 unit wide, and plank `i` is `height[i]` units tall. A rectangular poster covers a run of neighbouring planks from the ground up, so it cannot be taller than the shortest plank of the run.

You have **one spare plank of height `spare`**. You may take out **at most one** plank and put the spare in its place. The spare cannot be cut or stretched, and may be shorter or taller than the plank it replaces. You may also keep the fence as it is.

**Find the largest area (width times height) of a poster.**

Write the function `biggestPoster(height, spare)` (in Python and C: `biggest_poster`) that returns this area.
