Before the college final, the groundsman fixes `n` flag poles all round the boundary. He goes round once and plants them **in order of height, never a shorter one after a taller one**. Several poles may have the same height.

You start reading the heights at the pavilion gate and go once round the circle. The groundsman did not start there. So your list is a sorted list that has been **cut at some place, with the two parts swapped**. The cut may also be at the very start, which leaves the list sorted.

Heights are measured from a chalk mark on each pole, so they can be negative.

**Find the smallest height in the list.** Try to look at as few poles as you can.

Write the function `lowestFlag(height)` (in Python and C: `lowest_flag`) that returns it.
