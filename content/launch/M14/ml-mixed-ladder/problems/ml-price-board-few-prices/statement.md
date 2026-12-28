A stall at the mela sells `n` things. Its old board has room for only a few prices, so the owner will round. She has one rule: **nobody pays more than the price on the label**. So every thing is sold at one of the prices on the board that is not above its label price.

A thing with label price $p$ that is sold at board price $b$ and is bought $w$ times has the loss $w \cdot (p - b)^2$. The loss of a board is the sum over all things. The board prices may be any numbers, and every thing must have a board price it can use.

**Write `board_losses(prices, sold, k)`.** `prices` and `sold` are 1-D whole number arrays of length `n`, in no special order. Return `k` whole numbers: the smallest possible loss with **at most 1** price on the board, with at most 2, and so on up to at most `k`. `k` can be larger than `n`. Do not change the inputs.

The program around your function reads the cases and prints the losses.
