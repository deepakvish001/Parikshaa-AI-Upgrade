Merge instance masks and a class map into one panoptic map, then score it with Panoptic Quality.

Classes are `0` to `K - 1`. Classes below `T` are **things** (each vehicle its own piece); the others are **stuff** (all pixels of a class one piece).

**Part 1: `merge_map(masks, scores, classes, stuff, T, keep, area_min)`.** Start empty; 0 means free. Pieces are numbered `1, 2, 3, ...` in painting order.

1. Take the `N` masks by score, highest first (tie: smaller index). Count the mask's free pixels. If none, or **less than** `keep` percent of all its pixels, skip it. Else paint its free pixels as the next piece. Painted pixels never change.
2. Then stuff classes `T, T + 1, ..., K - 1` in order: count free pixels of that class in `stuff`; if **at least** `area_min`, paint them as the next piece. Where `stuff` names a thing class it is ignored. (`K` is not passed.)

`masks` `(N, H, W)` 0/1, `scores`, `classes` length `N`, `stuff` `(H, W)`. Return the map `(H, W)` and the classes of piece 1, 2, 3 and so on.

**Part 2: `map_quality(pieces, piece_class, truth, truth_class, K)`.** `truth` has pieces `1` to `S` with classes `truth_class`; 0 is **void**. For painted $p$ and true $g$, $p'$ is $p$ without void pixels:

$$\text{IoU}(p, g) = \frac{|p' \cap g|}{|p' \cup g|}$$

They **match** if same class and IoU **greater than** 0.5. Per class: `TP` matches; `FP` unmatched painted pieces, not counting one with **more than half** its pixels on void; `FN` unmatched true pieces.

$$\text{PQ}_{class} = \frac{\text{sum of the IoU of its matches}}{TP + FP / 2 + FN / 2}$$

All zero gives `-1`, left out of the mean. Return the `K` values $\text{PQ}_{class}$ and their mean over the classes that count. Do not change the inputs.
