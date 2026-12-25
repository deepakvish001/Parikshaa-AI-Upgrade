import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


kind, m, n, C = A[1], A[2], A[3], A[4]
if kind in ("exact", "cycle", "gap", "same"):
    # anti modes: tankers that stop at exactly r litres, a few tankers that leave on every request so the
    # return time shows, long runs of refusals while tankers are away, and equal tankers that tie
    if kind == "exact":
        x = rng.randint(2, 9)
        r, T = C - 3 * x, rng.randint(1, 4)
        cap = [C] * m
        asks = [x if rng.random() < 0.9 else x + 1 for _ in range(n)]
    elif kind == "cycle":
        r, T = C, m + rng.randint(-1, 1)
        cap = rng.sample(range(C // 2, C), m)
        asks = arr(n, 1, 5)
    elif kind == "gap":
        r, T = C, 997
        cap = arr(m, C // 2, C)
        asks = arr(n, 1, C // 4)
    else:
        r, T = C - 2, rng.randint(2, 6)
        cap = [C] * m
        asks = arr(n, 1, 2)
    print(m, n, r, T)
    print(*cap)
    print(*asks)
    sys.exit()
if kind == "random":
    r, T = rng.randint(0, C), rng.randint(1, 4)
    cap = arr(m, 1, C)
    asks = arr(n, 1, max(1, C // 2))
elif kind == "ties":
    r, T = 3, rng.randint(1, 3)
    cap = [C] * m
    asks = [rng.choice([1, C // 2 + 1, C]) for _ in range(n)]
elif kind == "busy":
    r, T = C, rng.randint(1, 50000)
    cap = arr(m, C, C)
    asks = arr(n, 1, C // 2)
else:
    r, T = 0, 5
    cap = arr(m, C - 1000, C)
    asks = arr(n, 1, 5)
print(m, n, r, T)
print(*cap)
print(*asks)
