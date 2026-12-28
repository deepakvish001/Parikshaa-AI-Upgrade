A post office sorts parcels into three bins, `0`, `1` and `2`. Machines measured every parcel, and tired typists typed its bin. **For new parcels, name the right bin.** You design the model yourself.

What the office knows about its data:

- The parcels of one bin look alike: in the measurements each bin is **one heap**. The heaps overlap a little, and all three have the same shape and about the same number of parcels.
- The measurements come in different units, and some move together.
- **About one typed bin in three is wrong**, and the mistakes are not spread evenly: some bins suffer much more than others. Which ones, and how much, nobody wrote down.
- For the new parcels you are judged against the **right** bin, not against what a typist would have typed.
- An earlier program let the nearest old parcels vote. It stayed near 70 percent, even with many more parcels.

The score is taken over all new parcels of all cases in one test file:

$$\text{score} = \frac{\#\{\text{new parcels with the right bin}\}}{\#\{\text{new parcels}\}}$$

An answer passes when $\text{score} \ge 0.88$.

**Write `sort_parcels(old, typed, new)`.** `old` is a float array of shape `(n, d)`, `typed` holds the `n` typed bins, and `new` has the shape `(q, d)`. Return `q` whole numbers from 0 to 2. Do not change the inputs.

The program around your function reads the cases and prints your answers.
