At a wedding hall the sound person first listens to the whole hall and then turns each microphone up or down. A small block inside a network does the same with the channels of a photo.

The photos are an array `maps` of shape $(N, C, H, W)$: photo, channel, row, column. **Each photo gets its own knobs**, one for each channel, in these steps:

1. Listen: $z_c$ is the mean of all $H \cdot W$ numbers of channel $c$ of this photo.
2. A narrow layer with $r$ outputs: $h = \max(0, \; W_1 z + b_1)$, number by number.
3. A layer back to $C$ numbers: $u = W_2 h + b_2$.
4. The knob of channel $c$ is a number between 0 and 1:

$$g_c = \frac{1}{1 + e^{-u_c}}$$

Then every number of channel $c$ is multiplied by $g_c$. `W1` has the shape $(r, C)$, `W2` has the shape $(C, r)$, `b1` has $r$ numbers and `b2` has $C$.

The team also watches how far the knobs of a photo are closed. $\ln$ is the natural logarithm:

$$\text{shut} = -\frac{1}{C} \sum_{c} \ln g_c$$

**Write `turn_knobs(maps, W1, b1, W2, b2)`.** Return two arrays: the new maps with the shape of `maps`, and `shut` with one number for each photo, shape $(N,)$. Do not change the inputs.

The numbers $u_c$ can be as large as billions and more, on both sides of 0. The true `shut` is always an ordinary finite number, and your answer must be too. The program around your function reads the cases and prints the results.
