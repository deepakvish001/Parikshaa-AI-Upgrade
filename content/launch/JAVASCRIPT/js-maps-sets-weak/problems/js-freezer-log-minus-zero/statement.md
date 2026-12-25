The ice-cream stall at a fair notes the freezer's reading again and again. A reading is a JavaScript number. A broken sensor gives `NaN`. The reading `-0` means "a little below zero" and `0` means "a little above", so **`-0` and `0` are two different readings**. All `NaN` readings are the **same** reading.

**Write the function `makeLog()`.** It returns an object with two methods:
- `add(x)` notes the reading `x` and returns how many times this same reading has been noted so far;
- `kinds()` returns how many different readings have been noted.

The program around your function turns each word of the input into a number with `Number(word)`, calls `add` for each, and prints the answers and then `kinds()`.
