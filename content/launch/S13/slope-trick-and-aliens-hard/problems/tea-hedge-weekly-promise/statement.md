A hedge in a Munnar tea garden has `n` bushes in a row, going up a slope. Bush `i` is `height[i]` cm above a mark on the wall. For a photo the hedge must look like a gentle stair: no bush may be lower than the bush before it, and no bush may be more than `step` cm higher than the bush before it.

Making a bush one cm lower or higher costs 1 rupee. The new heights are integers, and no bush goes below the mark, so every height is at least 0.

There are `n` weeks. In week `i` a visitor comes who was promised that bush `i` will be exactly `promise[i]` cm high. For him the hedge is shaped as cheaply as possible, with the stair rule for all bushes and with this one height fixed. After the visit all bushes go back to the old heights `height[1..n]`, so every week starts from the same hedge.

**Find the total cost of all `n` weeks.**

Write the function `totalTrim(n, step, height, promise)` (in Python and C: `total_trim`) that returns this total.
