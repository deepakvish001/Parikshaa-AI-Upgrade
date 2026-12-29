Send one black and white photo through a function that accepts only a batch, and return a 2-D table again.

A photo is a table of brightness numbers of shape `(h, w)`, so it has 2 axes.

The ready function `machine` takes a **batch**, a stack of photos with 4 axes: `(photos, rows, columns, colours)`. From each photo it subtracts that photo's smallest number, so the darkest dot becomes 0. It returns an array of the same 4-axis shape.

**Write `clean_one(photo)`.** `photo` has shape `(h, w)`. Call `machine` on it as a stack of 1 photo with 1 colour.

**Return the result as a table of shape `(h, w)`.**

A photo can be very thin: `h` or `w` may be 1. The answer must still have exactly 2 axes.

The surrounding program reads the cases and prints the results. `machine` is already written there.
