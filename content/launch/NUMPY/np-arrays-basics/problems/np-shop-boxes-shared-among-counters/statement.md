**Write `share_boxes(van1, van2, k)`.** `van1` and `van2` are 1-D arrays of dtype `int64`, and either may be empty. Line up **all of `van1`, then all of `van2`**, and cut the line into `k` pieces without changing the order. Return a list of `k` 1-D arrays, the boxes of counter 1, counter 2, and so on.

The pieces are as equal as possible: with `m` boxes, the first `m % k` counters get one box more than the others. A counter may get no box.

Do not change the inputs. The program around your function reads the cases and prints the results.
