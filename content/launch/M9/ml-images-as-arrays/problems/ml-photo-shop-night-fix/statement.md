**Find the bugs** in a program that brightens dark photos.

`photo` is a `uint8` array `(H, W, C)`. **`fix_night_photo(photo, bright, contrast, gamma)` should** do this to every number $x$, in order:

1. **Brightness:** $a = x + \text{bright}$ (`bright` is a whole number, 0 or more).
2. **Contrast** about the middle grey 128, so $b = 128 + \text{contrast} \cdot (a - 128)$.
3. **Clip:** $c = 0$ if $b < 0$, $c = 255$ if $b > 255$, else $c = b$.
4. **Gamma:**

$$y = 255 \cdot \left(\frac{c}{255}\right)^{\text{gamma}}$$

Return $y$ for the whole photo as a **float** array of the same shape. Do not round, and do not change `photo`.

**What people see.**

- the brightest lights come out darker than the wall behind them;
- with strong contrast some of the darkest corners are `nan`, and with gamma 2 they come out nearly white;
- after someone repaired the lights alone, a lamp, a white shirt and a white wall all came out as the same number, even at low contrast.

**Find what is wrong and repair `fix_night_photo`.**
