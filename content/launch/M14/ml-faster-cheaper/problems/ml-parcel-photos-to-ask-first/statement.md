Choose `b` photos for a person to label: the most uncertain ones, kept apart from each other.

**Write `photos_to_ask(chances, places, b, d)`.** `chances` `(n, c)` integers: `chances[i]` adds up to 1000 (parts in a thousand). `places` `(n, k)` integers: `places[i]` is photo `i` as a point.

A photo's **margin** is its largest chance minus the second largest (0 if the largest appears twice). Line the photos up: smallest margin first, ties smaller index first. Then:

1. **First walk.** Go down the line; take a photo if its Euclidean distance to **every** photo taken is at least `d`. Else pass over it. Stop at `b`.
2. **Second walk.** If fewer than `b`, go down the line again and take passed-over photos, ignoring distance, until `b`.

**Return the indices of the `b` photos in the order taken, and how many came from the first walk.** Do not change the inputs.

There can be 20000 photos and `b` up to 1200; a plain Python loop over every photo against every taken photo is too slow.
