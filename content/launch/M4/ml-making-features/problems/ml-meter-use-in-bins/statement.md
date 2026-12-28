The electricity office of Kota wants to put homes into groups by their monthly units, from light users to heavy users, with about the same number of homes in each group. The borders come from last year's homes and are then used for new homes.

**Write `use_in_bins(old, new, q)`.** `old` and `new` are 1-D float arrays of whole numbers of units, not sorted, and `q` is the number of groups the office asks for.

**The borders.** Sort `old` in rising order and count the places from 0, so $s_0$ is the smallest and $s_{n-1}$ the largest of the $n$ values. Border $i$, for $i = 0, 1, \dots, q$, sits at the place $p_i$. With $k$ the whole part of $p_i$, the border $b_i$ is

$$p_i = \frac{i \cdot (n - 1)}{q}, \qquad b_i = s_k + (p_i - k) \cdot (s_{k+1} - s_k)$$

and $b_i = s_k$ when $p_i$ is a whole number. Round every border to 6 decimals, so that tiny machine errors cannot move a home. If some borders are equal, keep **only one** of them. So there may be fewer groups than `q`.

**The groups.** They are numbered from `0`, and group $j$ lies between border $j$ and border $j + 1$ of the borders that are left. A home exactly on a border between two groups belongs to the **upper** group. A home at or below the first border is in the first group, and a home at or above the last border is in the last group. If only one border is left, every home is in group `0`.

Return two arrays: the borders that are left, in rising order, and the group of each value of `new`, in the order of `new`.
