A black and white photo of the school notice board is a table of brightness numbers. Its shape is `(h, w)`: `h` rows and `w` columns. Each direction you can count along is called an **axis**, so the photo has 2 axes.

The school has a ready function `machine`. It never takes one photo. It takes a **batch**, which means a stack of photos, with 4 axes in this order:

`(photos, rows, columns, colours)`

For each photo in the stack, `machine` finds the smallest number of that photo and takes it off all the numbers of that photo. So the darkest dot becomes 0. It gives back an array of the same 4-axis shape.

**Write `clean_one(photo)`.** It gets one photo of shape `(h, w)`. Call `machine` on it as a stack of 1 photo with 1 colour, and return the result as a table of shape `(h, w)` again.

A photo can be very thin: `h` or `w` may be 1. The answer must still have exactly 2 axes, `(h, w)`.

The program around your function reads the cases and prints the results. `machine` is already written there.
