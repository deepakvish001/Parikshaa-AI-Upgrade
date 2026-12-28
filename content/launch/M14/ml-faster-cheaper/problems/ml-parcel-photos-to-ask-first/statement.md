A parcel company's app looks at a photo and gives a chance to each kind of damage. A person can check only `b` photos today, and the model will learn from the answers. Asking about ten copies of the same doubtful photo teaches it one thing, so the photos should also be different from each other.

For photo `i`, `chances[i]` holds whole numbers that add up to 1000 (parts in a thousand), one for each kind. Its **margin** is the largest number minus the second largest. If the largest number appears twice, the margin is 0. `places[i]` is the photo as a point; photos that look alike are close.

Put the photos in **line**: smallest margin first, and with equal margins the smaller index first. Then:

1. **First walk.** Go down the line. Take a photo if its Euclidean distance to **every** photo taken so far is at least `d`. Otherwise pass over it. Stop when `b` photos are taken.
2. **Second walk.** If the line ended with fewer than `b`, go down the line once more and take the photos passed over, without looking at distance, until there are `b`.

**Write `photos_to_ask(chances, places, b, d)`.** `chances` is an integer array of shape `(n, c)` and `places` an integer array of shape `(n, k)`. Return the indices of the `b` photos **in the order they were taken**, and how many of them came from the first walk. Do not change the inputs.

There can be 20000 photos and `b` can be 1200. Then a plain Python loop over every photo and every photo taken so far is too slow.

The program around your function reads the cases and prints the results.
