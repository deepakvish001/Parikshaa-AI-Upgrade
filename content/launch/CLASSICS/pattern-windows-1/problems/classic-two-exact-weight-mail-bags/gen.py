import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, t, kind = A[1], A[2], A[3]
if kind == "small":
    w = arr(n, 1, 3)
elif kind == "ones":
    w = [1] * n
elif kind == "full":
    w = [t] * n
elif kind == "wide":
    w = arr(n, 1, 1000)
elif kind == "period":
    block = arr(rng.randint(2, 4), 1, 4)
    w = [block[i % len(block)] for i in range(n)]
elif kind == "halves":
    w = [rng.choice([t // 2 or 1, t // 2 or 1, t]) if t <= 1000 else 1000 for _ in range(n)]
else:
    w = [1000] * n
print(n, t)
print(*w)
