import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])
# Args: id n d hi wmax [mode]. Without mode: stretches in hi/2..hi, w in 0..wmax.
# With a mode, w = wmax exactly. Modes: late, first, total, even (see below).


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, d, hi, wmax = A[1], A[2], A[3], A[4]
mode = A[5] if len(A) > 5 else ""
if mode == "":
    print(n, d, rng.randint(0, wmax))
    print(*arr(n, max(1, hi // 2), hi))
else:
    w = wmax
    if mode == "late":
        # one long stretch near the end: warm-up plus that stretch decides the limit
        a = arr(n, 1, 10)
        a[n - 1 - rng.randrange(10)] = hi
    elif mode == "first":
        # the longest stretch is ridden on day one, without a warm-up
        a = arr(n, 1, 10)
        a[0] = hi
    elif mode == "total":
        a = arr(n, hi - 1000, hi)
    elif mode == "even":
        # equal stretches, so the number of days is exactly at the edge
        a = [hi] * n
    print(n, d, w)
    print(*a)
