At a courier hub in Surat, every parcel is weighed on arrival. A weight is a whole number of grams from `0` (an empty envelope) to `1000000`. Many parcels have the same weight: a shop often sends ten boxes of the same size.

The hub manager, Mrs. Desai, asks `q` questions. Each question is a number `k`, and it means: **if all the parcels stood in one line from lightest to heaviest, how heavy would the `k`-th parcel be?**

Parcels of equal weight are counted one by one. If the weights are `0 0 5`, the 1st and the 2nd lightest parcels both weigh `0`, and the 3rd weighs `5`.

Write the function `kthSmallestValues(a, ks)`. It gets the array `a` of weights and the array `ks` of questions, and returns the answers in the same order as the questions. The code that reads the input and prints the answers is already written.

There are at most `50` questions, and every `k` is between `1` and `n`, so every question has an answer.
