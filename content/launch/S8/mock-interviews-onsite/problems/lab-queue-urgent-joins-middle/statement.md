A blood test counter keeps one queue of patients. Three things can happen:

- `J x`: patient `x` joins at the back.
- `U x`: patient `x` is urgent and enters the middle. If `len` people are waiting, `x` stands right behind the first `(len + 1) / 2` of them (rounded down).
- `S`: the front patient is served and leaves.

**For every `S`, report the number of the patient served, or `-1` if nobody is waiting.**

Write the function `serveTokens(ops)` (in Python and C: `serve_tokens`) that returns these numbers in order.
