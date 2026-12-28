Attention by itself does not know the order of the words: "dog bites man" and "man bites dog" look the same to it. So each place in the text gets its own row of numbers, and that row is added to the word's vector. Here you build those rows without any training, only from waves.

Call the place of a word its **seat** `p`. A row has `d` columns, and `d` is **even**. The columns go in pairs, `k = 0, 1, ..., d/2 - 1`. Pair `k` holds a sine and a cosine of one and the same angle:

$$T_{p,\,2k} = \sin\left(\frac{p}{base^{2k/d}}\right) \qquad T_{p,\,2k+1} = \cos\left(\frac{p}{base^{2k/d}}\right)$$

So the columns 0, 2, 4, ... are sines, the columns 1, 3, 5, ... are cosines, and every next pair waves more slowly. Angles are in radians.

**Write `seat_waves(n, d, start, base)`.** Return a float64 array of shape `(n, d)`: its first row is for seat `start`, the next for seat `start + 1`, and so on, `n` seats in all. Seats are counted from 0, and `start` can be as large as a million, so work in float64 throughout.

The program around your function reads the cases and prints the table.
