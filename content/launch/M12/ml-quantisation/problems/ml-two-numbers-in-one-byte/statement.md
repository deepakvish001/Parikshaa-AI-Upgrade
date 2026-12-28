A weight stored in 4 bits is a whole number from -8 to 7. A computer can not address half a byte, so we put **two weights in one byte**.

The 4 bits of a weight $q$ are those of $q$ if it is 0 or more, and those of $q + 16$ if it is negative. So 5 is `0101`, and -3 is 13, which is `1101`.

The weights go in pairs, in order. The **first** of a pair takes the **low** half of the byte (the bits worth 1, 2, 4 and 8), the **second** takes the **high** half (worth 16, 32, 64 and 128). If the number of weights is odd, the last byte has 0 in its high half.

**Write three functions.**

- `pack4(q)`: `q` is a 1-D `int8` array of `n` weights. Return the bytes as a `uint8` array of length $\lceil n / 2 \rceil$.
- `unpack4(data, n)`: `data` is such a `uint8` array. Return the `n` weights with their signs, without the padding.
- `dot4(data, v, scale)`: `v` is a 1-D `int8` array of `n` inputs. Return this number, where $q_i$ are the weights inside `data`:

$$\mathrm{scale} \cdot \sum_{i=1}^{n} q_i \cdot v_i$$

The sum must be exact: it can be far larger than an `int8` holds. Do not change the inputs.
