Given two circular lists `a` and `b` of `n` numbers, **print `YES` and the smallest `k ≥ 0` with `b` = `a` rotated left by `k`, or `NO` if there is no such `k`.** Do this for each ride.

Rotated left by `k` means `b[i] = a[(i + k) % n]` for every `i`. The lists are cabin stickers of a giant wheel read before (`a`) and after (`b`) a ride, and a changed sticker can make every `k` fail.

Write two functions. `matchesAt(a, b, k)` returns true when `b[i] == a[(i + k) % n]` for every `i`. `findRotation(a, b)` returns the smallest matching `k` from `0` to `n - 1`, or `-1`. The surrounding program reads the rides and prints `YES k` or `NO`.

Values can repeat, so more than one `k` can work; print the smallest. If `a` and `b` are equal, the answer is `YES 0`.
