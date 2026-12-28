A drone takes several photos over a field. In each photo someone marks the tops of the poles. One photo gives only a ray towards a pole; two or more photos fix its place. The marks are a little off, so the rays do not quite meet.

Each photo has a 3 × 4 **camera matrix** $P$. It takes a place $(X, Y, Z)$ to the pixel $(a/c, b/c)$, where $(a, b, c) = P(X, Y, Z, 1)$. A multiple of $P$ gives the same pixels, and the given matrices have **any size and any sign**.

First bring every $P$ to one form. Divide it by the length of the first three numbers of its last row; then, if the determinant of its left 3 × 3 part is negative, change the sign of all its numbers. Now $c$ is the **depth**: how far the place lies in front of the camera, negative if behind.

The place of a pole is the one $(X, Y, Z)$ with the smallest sum over the photos that show it, where $(u, v)$ is the mark in that photo:

$$\sum \left((u\,c - a)^2 + (v\,c - b)^2\right)$$

**Write `locate_poles(cams, marks, shown)`.** `cams` has shape `(m, 3, 4)`, `marks` shape `(n, m, 2)`, and `shown` is a boolean array of shape `(n, m)`: is pole `i` marked in photo `j`? Marks that are not shown hold `-1, -1` and mean nothing. Return three arrays:

- the status, integers of shape `(n,)`: `0` if fewer than 2 photos show the pole; `1` if the place has a depth above 0 in **every photo that shows it**; else `2`, a false match;
- the places, shape `(n, 3)`, with `0, 0, 0` for status 0. Status 2 still reports its place;
- the pixel error, shape `(n,)`, `0` for status 0: the root of the mean, over the photos that show the pole, of the squared distance between the mark and the pixel of the place.

Do not change the inputs. The program around your function reads the cases and prints the results.
