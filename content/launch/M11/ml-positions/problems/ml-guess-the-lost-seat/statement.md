Find each vector's lost seat (position) after a rotary turn, from the vector before the turn and a noisy copy after it.

A vector on seat $p$ is **turned**: channels $2j$ and $2j+1$ turn together by the angle $\theta = p \cdot w_j$, with speed $w_j = \text{base}^{-2j/d}$:

$$(a, b) \rightarrow (a\cos\theta - b\sin\theta,\ a\sin\theta + b\cos\theta)$$

For each passenger we have the vector before (`x`) and a slightly **noisy** copy of it after the turn (`y`). Seats run from 0 to `P - 1`, and two passengers may have the same seat. The **miss** of seat $p$ is the squared distance between the vector turned to seat $p$ and the noisy copy:

$$\text{miss}(p) = \|\text{turn}(x, p) - y\|^2$$

**Write `find_seats(x, y, P, base)`.** `x` and `y` are float64 arrays of shape `(n, d)`, with `d` even. Return two arrays of shape `(n,)`:

1. `seat`: the seat from 0 to `P - 1` with the smallest miss, as integers. If several seats have the same miss, take the **smallest** seat;
2. `miss`: that smallest miss.

You need not worry about near ties: either every seat has exactly the same miss (this happens when `x` or `y` is all zeros), or the best miss is smaller than every other by at least `0.0001`.

There are up to 4 million pairs of a passenger and a seat, so do not store `d` numbers for each of them. Do not change the inputs. The program around your function reads the cases and prints the seats and misses.
