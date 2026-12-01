At the Pushkar mela there is a giant wheel with `n` cabins in a circle. Each cabin has a sticker with a number, and two cabins can have the same sticker. Before a ride, Tara stands at the gate and writes down the stickers, starting from the cabin at the gate and going around the circle: this is the list `a`. After the ride she does the same again: this is the list `b`.

The wheel can only turn. If it turned by `k` cabins, the cabin that was `k` places further along is now at the gate, so `b` is `a` **rotated left by `k`**: `b[i] = a[(i + k) % n]` for every `i`. But maybe somebody changed a sticker during the ride, and then no turn explains `b`.

**For each ride, print `YES` and the smallest `k ≥ 0` with `b` = `a` rotated left by `k`, or `NO` if there is no such `k`.**

Write two functions. `matchesAt(a, b, k)` returns true when `b[i] == a[(i + k) % n]` for every `i`. `findRotation(a, b)` returns the smallest `k` from `0` to `n - 1` that matches, or `-1` if none does. The program around them reads the rides and prints `YES k` or `NO`.

When stickers repeat, more than one `k` can work; print the smallest. If `a` and `b` are equal, the answer is `YES 0`.
