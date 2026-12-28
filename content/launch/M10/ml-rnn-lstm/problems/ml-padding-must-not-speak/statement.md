A karaoke machine reads many song lines at once. Short lines are filled up with blanks, and the blanks hold leftover numbers. A **mask** says which places are real words (1) and which are blanks (0). A blank may stand anywhere: at the start, in the middle or at the end.

Every line starts with a state of zeros. At a real place the state $h$ (a row of $H$ numbers) is renewed from the word $x$:

$$h_{new} = \tanh(x W + h U + b)$$

At a blank the state **stays exactly as it was**.

**Write `hush_padding(X, mask, W, U, b)`.** `X` has shape `(N, T, D)`, `mask` is an integer array `(N, T)`, `W` is `(D, H)`, `U` is `(H, H)`, `b` is `(H,)`. Return two arrays of shape `(N, H)`:

- `last`: the state of each line after its last place;
- `mean`: the average of the states at the **real** places of the line only.

A line with no real place gets zeros in both. Do not change the inputs. A loop over places is fine, but working number by number in plain Python is too slow.
