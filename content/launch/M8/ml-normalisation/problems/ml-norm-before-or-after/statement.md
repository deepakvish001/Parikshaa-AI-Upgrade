A deep network is a stack of $L$ blocks. Each block adds a small change to what it gets, so the input has a straight road to the end. A levelling step keeps the numbers in size. It can sit **inside** the branch, before the block works, or **on the road**, after the change was added. You run the same weights both ways and look at what arrives.

A row $x$ has $d$ numbers. Its size and its levelled form are

$$s(x) = \sqrt{\frac{1}{d} \sum_{j} x_j^2 + eps} \qquad \text{level}(x) = \frac{x}{s(x)}$$

There is no gain and the mean is not taken off. Block $l$ has a matrix $A_l$ of shape $(d, h)$ and a matrix $B_l$ of shape $(h, d)$. Its branch is

$$f_l(x) = \max(0,\ x A_l)\, B_l$$

**Before.** Start with $x_0 = x$. For $l = 1, \dots, L$:

$$x_l = x_{l-1} + f_l(\text{level}(x_{l-1}))$$

and once, after the last block, the answer is $\text{level}(x_L)$.

**After.** Start with $x_0 = x$. For $l = 1, \dots, L$:

$$x_l = \text{level}(x_{l-1} + f_l(x_{l-1}))$$

and the answer is $x_L$, with nothing more at the end.

**The share of the input.** Follow the straight road only, past all branches: the first $x$ arrives multiplied by $1 / s$ for every levelling that sits **on the road**. In "before" that is only the last one. In "after" it is one for each block. This product is the share, one number for each row.

**Write `run_both(x, first, second, eps)`.** `x` has shape $(n, d)$, `first` holds all $A_l$ in shape $(L, d, h)$, `second` holds all $B_l$ in shape $(L, h, d)$. Every row runs on its own. Return four arrays: the answer of "before" $(n, d)$, the answer of "after" $(n, d)$, the shares of "before" $(n)$, the shares of "after" $(n)$. Do not change the inputs.

The program around your function reads the cases and prints the results.
