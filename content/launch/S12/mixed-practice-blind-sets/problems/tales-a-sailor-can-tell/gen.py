import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind, d, top = A[1], A[2], A[3], A[4]
if kind == "random":
    p = arr(n, 1, top)
elif kind == "equal":
    p = [top] * n
elif kind == "up":
    p = sorted(rng.sample(range(1, top + 1), n))
elif kind == "down":
    p = sorted(rng.sample(range(1, top + 1), n), reverse=True)
elif kind == "distinct":
    p = rng.sample(range(1, top + 1), n)
elif kind == "two":
    p = [rng.choice([1, top]) for _ in range(n)]
elif kind == "steps":
    p = [1 + (i % 5) * d for i in range(n)]
else:
    p = [top - rng.randint(0, 50) for i in range(n)]
print(n, d)
print(*p)
