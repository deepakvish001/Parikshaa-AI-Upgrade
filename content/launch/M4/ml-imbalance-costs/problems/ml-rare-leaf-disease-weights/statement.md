A farm office near Nashik sorts photos of tomato leaves into `k` kinds, numbered `0` to `k - 1`. Healthy leaves are many and some diseases are rare, so a plain count of mistakes hardly notices a disease that is always missed.

The office gives every kind a **weight**. Let $n$ be the number of photos, $n_c$ the number of photos whose true kind is $c$, and $P$ the number of kinds that appear in the truth **at least once**. Then

$$w_c = \frac{n}{P \cdot n_c}$$

A kind that never appears in the truth gets the weight `0`.

Each photo carries the weight of its **true** kind. The **weighted share of mistakes** is the total weight of the wrongly sorted photos divided by the total weight of all photos.

**Write `fair_mistakes(truth, guess, k)`.** `truth` and `guess` are 1-D whole-number arrays of the same length. Return two things: the array of `k` weights, and the weighted share of mistakes. A guess may be a kind that the truth never holds. Do not change the inputs.

The program around your function reads the cases and prints the results.
