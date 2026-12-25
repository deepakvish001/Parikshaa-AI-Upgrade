import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, d, kind = A[1], A[2], A[3]
if kind == "random":
    p = arr(n, 1, d)
elif kind == "small":
    p = arr(n, 1, min(d, 6))
elif kind == "ones":
    p = [1] * n
elif kind == "tiny-gaps":
    p = arr(n, 1, 3)
elif kind == "late":
    p = arr(n, d, min(500000, d + 3))
elif kind == "none":
    p = arr(n, min(500000, d + 1), min(500000, d + 9))
elif kind == "distinct":
    p = [i % d + 1 for i in range(n)]
    rng.shuffle(p)
else:
    base = [2, 3, 5, 7]
    p = [rng.choice(base) for _ in range(n)]
print(n, d)
print(*p)
