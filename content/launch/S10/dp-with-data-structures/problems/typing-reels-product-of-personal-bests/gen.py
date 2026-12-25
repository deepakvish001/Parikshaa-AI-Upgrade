import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
if kind == "tiny":
    s = arr(n, 1, 3)
elif kind == "equal":
    s = [rng.randint(1, 10**6)] * n
elif kind == "up":
    s = sorted(rng.sample(range(1, 10**6 + 1), n))
elif kind == "down":
    s = sorted(rng.sample(range(1, 10**6 + 1), n), reverse=True)
elif kind == "distinct":
    s = rng.sample(range(1, 10**6 + 1), n)
elif kind == "two":
    s = [rng.choice([2, 1000000]) for _ in range(n)]
elif kind == "huge":
    s = arr(n, 999000, 10**6)
else:
    s = arr(n, 1, 20)
print(n)
print(*s)
