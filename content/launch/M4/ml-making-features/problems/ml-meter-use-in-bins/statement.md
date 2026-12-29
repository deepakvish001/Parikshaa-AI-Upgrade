Put homes into usage groups of about equal size, taking the borders from last year's homes and applying them to new homes.

**Write `use_in_bins(old, new, q)`.** `old` and `new` are 1-D float arrays of whole numbers of units, not sorted, and `q` is the number of groups asked for.

**The borders.** Sort `old` in rising order and count places from 0, so $s_0$ is the smallest and $s_{n-1}$ the largest of the $n$ values. Border $i$, for $i = 0, 1, \dots, q$, sits at the place $p_i$. With $k$ the whole part of $p_i$, the border $b_i$ is

$$p_i = \frac{i \cdot (n - 1)}{q}, \qquad b_i = s_k + (p_i - k) \cdot (s_{k+1} - s_k)$$

and $b_i = s_k$ when $p_i$ is a whole number. Round every border to 6 decimals, so tiny machine errors cannot move a home. If some borders are equal, keep **only one** of them. So there may be fewer groups than `q`.

**The groups** are numbered from `0`; group $j$ lies between border $j$ and border $j + 1$ of the borders left.

- A home exactly on a border between two groups belongs to the **upper** group.
- A home at or below the first border is in the first group, and at or above the last border in the last group.
- If only one border is left, every home is in group `0`.

**Return two arrays:** the borders left, in rising order, and the group of each value of `new`, in the order of `new`.
