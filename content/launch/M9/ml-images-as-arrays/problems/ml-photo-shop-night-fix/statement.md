A photo shop repairs dark photos of a night wedding. A helper wrote the program, and it is in your editor. It runs to the end, but the photos are wrong:

- the brightest lights come out darker than the wall behind them;
- with a strong contrast some of the darkest corners are printed as `nan` (not a number), and with gamma 2 they come out nearly white;
- the shop owner repaired the lights alone, but then a lamp, a white shirt and a white wall all came out as the same number, even at a low contrast.

**Find what is wrong and repair `fix_night_photo(photo, bright, contrast, gamma)`.** `photo` is a `uint8` array of shape `(H, W, C)`: rows, columns, channels, with whole numbers from 0 to 255. The function must do this to every number $x$ of the photo, in this order:

1. **Brightness:** add `bright`, a whole number that is 0 or more: $a = x + \text{bright}$.
2. **Contrast** about the middle grey 128: $b = 128 + \text{contrast} \cdot (a - 128)$. A contrast above 1 moves values away from 128, below 1 moves them closer to it.
3. **Cut to the allowed range, only once and only here:** $c = 0$ if $b < 0$, $c = 255$ if $b > 255$, and $c = b$ otherwise.
4. **Gamma:** a bend that keeps 0 and 255 in place:

$$y = 255 \cdot \left(\frac{c}{255}\right)^{\text{gamma}}$$

Return $y$ for the whole photo as a **float** array of the same shape. Do not round, and do not change `photo`.

The program around your function reads the cases and prints the results.
