import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
if kind == "tiny":
    x = arr(n, 0, 6)
elif kind == "small":
    x = arr(n, 0, 1000)
elif kind == "equal":
    x = [rng.randint(0, 10**9)] * n
elif kind == "two":
    a, b = rng.randint(0, 100), rng.randint(10**9 - 100, 10**9)
    x = [rng.choice([a, b]) for _ in range(n)]
elif kind == "sorted":
    x = sorted(arr(n, 0, 10**9))
elif kind == "reversed":
    x = sorted(arr(n, 0, 10**9), reverse=True)
elif kind == "high":
    x = arr(n, 10**9 - 10**6, 10**9)
else:
    x = arr(n, 0, 10**9)
print(n)
print(*x)
