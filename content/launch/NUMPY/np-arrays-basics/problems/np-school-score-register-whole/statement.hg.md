School ke test mein galat jawab par quarter marks kat-te hain, isliye score `12.75` ya `-2.25` bhi ho sakta hai. Purane register mein sirf whole marks ki jagah hai. School ka rule hai: **score ka fraction kaat kar likho**, yaani `12.75` banta hai `12` aur `-2.25` banta hai `-2`.

**`register_marks(scores)` likho.** `scores` one-dimensional `float64` array hai; har score quarters ki poori ginti hai. Usi length ka ek naya `int64` array return karo jisme har score ka fraction kata ho. `scores` ko mat badlo.

Function ke aas paas ka program register print karta hai, aur phir jo kata uska total, `sum(scores - register)`.
