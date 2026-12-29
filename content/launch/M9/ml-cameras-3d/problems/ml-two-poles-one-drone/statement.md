Find the 3D place of each pole from its marks in several photos.

Each photo has a 3 × 4 **camera matrix** $P$ that takes place $(X, Y, Z)$ to pixel $(a/c, b/c)$, with $(a, b, c) = P(X, Y, Z, 1)$. A multiple of $P$ gives the same pixels, and the given matrices have **any size and sign**.

First bring every $P$ to one form: divide by the length of the first three numbers of its last row; then, if the determinant of its left 3 × 3 part is negative, change the sign of all numbers. Now $c$ is the **depth**: how far the place is in front, negative if behind.

A pole's place is the $(X, Y, Z)$ with the smallest sum over photos showing it, with $(u, v)$ the mark:

$$\sum \left((u\,c - a)^2 + (v\,c - b)^2\right)$$

**Write `locate_poles(cams, marks, shown)`.** `cams` is `(m, 3, 4)`, `marks` `(n, m, 2)`, `shown` boolean `(n, m)`: is pole `i` marked in photo `j`? Unshown marks hold `-1, -1` and mean nothing. Return:

- status `(n,)`: `0` if fewer than 2 photos show it; `1` if the place has depth above 0 in **every photo showing it**; else `2`, a false match;
- places `(n, 3)`, `0, 0, 0` for status 0 (status 2 still reports its place);
- pixel error `(n,)`, `0` for status 0: root of the mean, over photos showing the pole, of the squared distance between mark and the place's pixel.

Do not change the inputs.
