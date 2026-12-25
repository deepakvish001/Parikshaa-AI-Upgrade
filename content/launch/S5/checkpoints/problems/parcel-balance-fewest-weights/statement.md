A village post office still uses a two-pan balance. The clerk has `n` metal weights. Each weight can be used at most once.

A parcel of `T` grams lies on the **left** pan. The clerk may put any weight on the left pan, on the right pan, or keep it aside. The parcel is weighed exactly when both pans hold the same total.

There are `q` parcels, weighed one at a time, and all weights come back after each. **For every parcel, find the fewest weights needed to weigh it exactly**, or `-1` if it cannot be done.

Write the function `fewestWeights(weights, parcels)` (in Python and C: `fewest_weights`) that returns the `q` answers.
