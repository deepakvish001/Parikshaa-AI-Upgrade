import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, kind, total = A[1], A[2], A[3]
print(t)
left = total
for q in range(t):
    s = rng.randint(1, 5)
    if kind in ("same", "five", "big"):
        s = 5
    elif kind == "one":
        s = 1
    k = left if q == t - 1 else rng.randint(0, min(left, 2 * total // t))
    left -= k
    words = [s]
    base = (rng.randint(0, 9), rng.randint(1, 5))
    for _ in range(s):
        if kind == "same":
            words += base
        elif kind == "big":
            words += [10**9 - rng.randint(0, 3), 10**9 - rng.randint(0, 3)]
        else:
            words += [rng.randint(0, 15), rng.randint(1, 8)]
    print(*words, k)
