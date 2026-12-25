import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
top = (1 << 30) - 1
if kind == "small":
    c = arr(n, 0, 15)
elif kind == "tiny":
    c = arr(n, 0, 1)
elif kind == "wide":
    c = arr(n, 0, top)
elif kind == "equal":
    c = [rng.choice([0, top, 12345, 1 << 29])] * n
elif kind == "two":
    p, q = rng.randrange(top + 1), rng.randrange(top + 1)
    c = [rng.choice([p, q]) for _ in range(n)]
elif kind == "high":
    c = [(rng.randrange(4) << 28) + rng.randrange(4) for _ in range(n)]
elif kind == "low":
    base = rng.randrange(1 << 20) << 10
    c = [base + rng.randrange(8) for _ in range(n)]
elif kind == "up":
    c = sorted(arr(n, 0, top))
elif kind == "mirror":
    half = arr(8, 0, top)
    c = [rng.choice(half) ^ rng.choice([0, top]) for _ in range(n)]
elif kind == "big":
    c = [top - i for i in range(n)]
print(n)
print(*c)
