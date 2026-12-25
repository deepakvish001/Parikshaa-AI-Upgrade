import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
how = A[3] if len(A) > 3 else "any"
if kind == "equal":
    h = [rng.randint(1, 10**6)] * n
elif kind == "two":
    h = [rng.choice([3, 7]) for _ in range(n)]
elif kind == "distinct":
    h = rng.sample(range(1, 10**6 + 1), n)
elif kind == "sorted":
    h = sorted(rng.sample(range(1, 10**6 + 1), n))
elif kind == "down":
    h = sorted(rng.sample(range(1, 10**6 + 1), n), reverse=True)
elif kind == "few":
    h = arr(n, 1, 3)
elif kind == "one_tall":
    h = [5] * n
    h[rng.randrange(n)] = 10**6
elif kind == "max":
    h = [10**6] * n
else:
    h = arr(n, 1, max(2, n))
k = {"one": 1, "all": n, "half": max(1, n // 2), "two": min(2, n)}.get(how, rng.randint(1, n))
print(n, k)
print(*h)
