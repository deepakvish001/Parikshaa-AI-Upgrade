A fence on the village road is made of `n` planks standing side by side. Every plank is 1 unit wide, and plank `i` is `height[i]` units tall. A painter wants to paint one **rectangular** poster on it. The poster covers a run of neighbouring planks from the ground up, so it cannot be taller than the shortest plank of the run.

He has **one spare plank of height `spare`**. Before painting, he may take out **at most one** plank of the fence and put the spare plank in its place. The spare plank cannot be cut or stretched, and it may be shorter or taller than the plank it replaces. He may also keep the fence as it is.

**Find the largest area (width times height) of a poster he can paint.**

Write the function `biggestPoster(height, spare)` (in Python and C: `biggest_poster`) that returns this area.
