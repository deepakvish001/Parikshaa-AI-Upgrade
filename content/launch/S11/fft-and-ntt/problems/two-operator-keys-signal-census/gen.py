import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
small = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31]
if A[0] > 100:
    p = {"mid": 40961, "germ": 47639}.get(kind, 49999)
else:
    p = rng.choice(small[:2] if kind == "tinyp" else small)
if kind == "zeros":
    keys = [0] * n
elif kind == "halfzeros":
    keys = [0 if i % 4 else rng.randrange(p) for i in range(n)]
elif kind == "one":
    keys = [1] * n
elif kind == "minus":
    keys = [rng.choice([p - 1, 1]) for _ in range(n)]
elif kind == "pairs":
    v = rng.randrange(1, p)
    keys = [rng.choice([v, p - v]) for _ in range(n)]
elif kind == "distinct":
    keys = [i % p for i in range(n)]
    rng.shuffle(keys)
else:
    keys = arr(n, 0, p - 1)
print(p, n)
print(*keys)
