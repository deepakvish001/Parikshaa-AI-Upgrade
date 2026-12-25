import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


# Args: seed n hi [mode]. Modes: one (one booth is far better every day), lure (the best
# booth of a day is only a little better, and taking it spoils the next day), max (every
# value is hi).
n, hi = A[1], A[2]
mode = A[3] if len(A) > 3 else "random"
print(n)
for i in range(n):
    if mode == "one":
        print(rng.randint(hi - 100, hi), rng.randint(0, 100), rng.randint(0, 100))
    elif mode == "lure":
        row = [rng.randint(0, 10)] * 3
        x = (i // 2) % 3
        row[x] = hi - 1 if i % 2 == 0 else hi
        if i % 2 == 0:
            row[(x + 1) % 3] = hi - 2
        print(*row)
    elif mode == "max":
        print(hi, hi, hi)
    else:
        print(*arr(3, 0, hi))
