A drone films a parking lot. One model finds single vehicles and gives one mask for each; their masks may overlap. A second model gives every pixel a class, but does not separate two cars. The team wants **one map** in which each pixel belongs to at most one piece, and then a score for it.

The classes are `0` to `K - 1`. Classes below `T` are **things** (car, bus): every vehicle is a piece of its own. The others are **stuff** (road, grass): all pixels of a class together are one piece.

**Part 1. Write `merge_map(masks, scores, classes, stuff, T, keep, area_min)`.** Start with an empty map; 0 means that a pixel is free. Pieces get the numbers `1, 2, 3, ...` in the order in which they are painted.

1. Take the `N` vehicle masks from the highest score to the lowest; with equal scores the one with the smaller index first. Count the pixels of the mask that are still free. If there are none, or if they are **less than** `keep` percent of all pixels of the mask, skip this mask completely. Otherwise paint its free pixels as the next piece. Painted pixels never change again.
2. Then take the stuff classes `T, T + 1, ..., K - 1` in this order. Count the pixels that are still free and have this class in `stuff`. If there are **at least** `area_min` of them, paint them as the next piece. Where `stuff` names a thing class, it is ignored and the pixel stays free. (`K` is not passed here: a class that never occurs in `stuff` has no pixels to paint.)

`masks` has shape `(N, H, W)` with 0 and 1, `scores` and `classes` have length `N`, and `stuff` has shape `(H, W)`. Return the map, shape `(H, W)`, and the list of the classes of piece 1, 2, 3 and so on.

**Part 2. Write `map_quality(pieces, piece_class, truth, truth_class, K)`.** `pieces` and `piece_class` are what part 1 returned. `truth` is a map of the same kind with pieces `1` to `S`, and `truth_class` holds their `S` classes. A 0 in `truth` is **void**: nobody knows what is there.

For a painted piece $p$ and a true piece $g$, let $p'$ be the pixels of $p$ that are not void in `truth`.

$$\text{IoU}(p, g) = \frac{|p' \cap g|}{|p' \cup g|}$$

They **match** if they have the same class and their IoU is **greater than** 0.5. (No piece can have two matches.) For each class count:

- `TP`: the matches;
- `FP`: painted pieces without a match, but a piece with **more than half** of its pixels on void is not counted;
- `FN`: true pieces without a match.

$$\text{PQ}_{class} = \frac{\text{sum of the IoU of its matches}}{TP + FP / 2 + FN / 2}$$

A class with `TP`, `FP` and `FN` all 0 gets `-1` and does not take part in the mean. Return two things: an array with the `K` values $\text{PQ}_{class}$, and their mean over the classes that take part.

Do not change the inputs.
