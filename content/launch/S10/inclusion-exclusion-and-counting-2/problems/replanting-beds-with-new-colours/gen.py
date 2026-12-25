import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


def perm(n):
    p = list(range(1, n + 1))
    rng.shuffle(p)
    return p


seed, kind = A[0], A[1]
if kind in ("any", "same", "shuffle", "two", "distinct", "one", "heavy", "fresh"):
    n = rng.randint(1, 7)
    top = min(n, 3)
    old = [rng.randint(1, top) for _ in range(n)]
    pots = [rng.randint(1, top) for _ in range(n)]
    if kind == "shuffle":
        pots = old[:]
        rng.shuffle(pots)
    elif kind == "same":
        old = [1] * n
        pots = [rng.randint(1, min(n, 2)) for _ in range(n)]
    elif kind == "two":
        old = [rng.randint(1, min(n, 2)) for _ in range(n)]
        pots = old[::-1]
    elif kind == "distinct":
        old = perm(n)
        pots = perm(n)
    elif kind == "one":
        pots = [1] * n
    elif kind == "heavy":
        old = [1 if rng.random() < 0.7 else rng.randint(1, n) for _ in range(n)]
        pots = [1 if rng.random() < 0.5 else rng.randint(1, n) for _ in range(n)]
    elif kind == "fresh":
        old = [rng.randint(1, n) for _ in range(n)]
        pots = [rng.randint(1, n) for _ in range(n)]
else:
    n = 3000
    if kind == "distinct":
        old = perm(n)
        pots = old[:]
    elif kind == "halves":
        old = [1] * 1500 + [2] * 1500
        pots = old[:]
    elif kind == "few":
        old = [rng.randint(1, 3) for _ in range(n)]
        pots = [rng.randint(1, 3) for _ in range(n)]
    elif kind == "roots":
        old = [rng.randint(1, 55) for _ in range(n)]
        pots = [rng.randint(1, 55) for _ in range(n)]
    elif kind == "big":
        old = [1] * 1700 + arr(1300, 2, n)
        pots = [1] * 1300 + arr(1700, 2, n)
    elif kind == "pairs":
        old = [i // 2 + 1 for i in range(n)]
        pots = old[:]
    else:
        old = arr(n, 1, n)
        pots = arr(n, 1, n)
    rng.shuffle(old)
    rng.shuffle(pots)
print(n)
print(*old)
print(*pots)
