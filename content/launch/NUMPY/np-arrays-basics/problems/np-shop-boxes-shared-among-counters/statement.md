Two vans bring boxes to a big shop. Each box has a number. The boxes are lined up: **all boxes of the first van, then all boxes of the second**. The line is cut into `k` pieces, one for each counter, without changing the order.

The pieces are as equal as possible: if `m` boxes are in the line, the first `m % k` counters get one box more than the others. A counter may get no box.

**Write `share_boxes(van1, van2, k)`.** `van1` and `van2` are 1-D arrays of dtype `int64`, and either may be empty. Return a list of `k` 1-D arrays, the boxes of counter 1, counter 2, and so on. Do not change the inputs. The program around your function reads the cases and prints the results.
