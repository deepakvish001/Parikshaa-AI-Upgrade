Fill every missing value in an array of hourly meter readings with the average of the values that are present.

A missing hour holds `nan`, "not a number", NumPy's sign for a missing value. Any sum with a `nan` in it is `nan`, and `nan == nan` is `False`. To find the gaps use `np.isnan(readings)`, which gives `True` at every gap.

**Write `fill_gaps(readings)`.** `readings` is a 1-D float array. **Return a new array** of the same length in which every gap holds

$$\text{average} = \frac{\text{sum of the present readings}}{\text{number of present readings}}$$

- The present readings stay as they are.
- A reading of `0` is a real reading, not a gap.
- If every reading is missing, fill all places with `0`.

Do not change `readings` itself: the program counts its gaps after your call.
