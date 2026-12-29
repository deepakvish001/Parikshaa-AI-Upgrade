Choose at most `k` board prices so that rounding every label price **down** to one of them loses as little as possible.

**Write `board_losses(prices, sold, k)`.** `prices` and `sold` are 1-D whole-number arrays of length `n`, in no special order. Each thing with label price $p$ must be sold at a board price $b \le p$. If bought $w$ times, its loss is $w \cdot (p - b)^2$; a board's loss is the sum over all things. Board prices may be any numbers.

**Return `k` whole numbers:** the smallest loss with **at most 1** price on the board, at most 2, and so on up to at most `k`. `k` can be larger than `n`. Do not change the inputs.
