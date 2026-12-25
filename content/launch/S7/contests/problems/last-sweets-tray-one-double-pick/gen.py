import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


kind, n = A[1], A[2]
if kind == "small":
    v = arr(n, -5, 9)
elif kind == "positive":
    v = arr(n, 1, 20)
elif kind == "negative":
    v = arr(n, -20, -1)
elif kind == "equal":
    v = [rng.choice([-3, 4, 7])] * n
elif kind == "two":
    v = [rng.choice([1, 50]) for _ in range(n)]
elif kind == "peaks":
    v = [rng.randint(80, 100) if i % 4 in (1, 2) else rng.randint(-5, 5) for i in range(n)]
elif kind == "sorted":
    v = sorted(arr(n, -30, 30))
elif kind == "big":
    v = arr(n, -10**6, 10**6)
elif kind == "huge":
    v = [rng.choice([10**6, -10**6]) for _ in range(n)]
else:
    v = [10**6] * n
print(n)
print(*v)
