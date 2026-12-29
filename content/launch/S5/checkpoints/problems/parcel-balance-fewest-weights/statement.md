On a two-pan balance, find the fewest weights needed to weigh a parcel exactly.

There are `n` weights, each usable at most once. A parcel of `T` grams lies on the **left** pan. Each weight may go on the left pan, on the right pan, or stay aside. The parcel is weighed exactly when both pans hold the same total.

There are `q` parcels, one at a time, and all weights come back after each. **For every parcel, give the fewest weights needed**, or `-1` if it cannot be done.

Write the function `fewestWeights(weights, parcels)` (in Python and C: `fewest_weights`) that returns the `q` answers.
