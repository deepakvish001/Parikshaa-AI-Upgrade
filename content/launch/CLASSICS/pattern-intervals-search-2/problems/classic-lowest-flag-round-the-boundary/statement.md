Find the smallest height in a sorted list that has been rotated. `n` flag poles stand round a ground, **in order of height, never a shorter one after a taller one**. Several poles may have the same height.

You read the heights starting at some other place and go once round the circle. So your list is a sorted list that has been **cut at some place, with the two parts swapped**. The cut may also be at the very start, which leaves the list sorted.

Heights can be negative.

**Find the smallest height in the list.** Try to look at as few poles as you can.

Write the function `lowestFlag(height)` (in Python and C: `lowest_flag`) that returns it.
