A farm field is a row of plots. The moisture of each plot is one byte of an `ArrayBuffer`, kept between `0` and `255`: a smaller value becomes `0`, a bigger one `255`, a fraction is rounded to the nearest whole number and an exact half to the even one. Workers look after **strips**, which are windows on the same land.

**Write `openStrip(buffer, start, len)`.** It returns a strip `s` over `len` plots from byte `start`, without copying.

- `s[k]` reads plot `k` of the strip and `s[k] = x` writes it. A negative `k` counts from the end: `s[-1]` is the last plot. Outside the strip, a read gives `undefined` and a write throws a `TypeError` and changes nothing.
- `k in s` is `true` exactly when `s[k]` is a plot of the strip.
- `s.length` is its number of plots, and spread (`[...s]`) gives their values.
- `s.water(x)` adds `x` to every plot of the strip.
- `s.sub(a, b)` returns a smaller strip of the **same land**, with `a` and `b` meaning what they mean in `subarray`.
- `s.copy()` returns a strip over its **own** new land with the same values.
- `Object.prototype.toString.call(s)` gives `[object Strip]`.
