import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
if kind == "tiny":
    a = arr(n, -3, 3)
elif kind == "pos":
    a = arr(n, 1, 100)
elif kind == "neg":
    a = arr(n, -100, -1)
elif kind == "same":
    a = [rng.choice([-1, 0, 1, 100, -100])] * n
elif kind == "alt":
    a = [(rng.randint(80, 100) if i % 2 == 0 else -rng.randint(80, 100)) for i in range(n)]
elif kind == "wrap":
    a = [-rng.randint(1, 5)] * n
    for i in range(max(1, n // 4)):
        a[i] = rng.randint(50, 100)
        a[n - 1 - i] = rng.randint(50, 100)
else:
    a = arr(n, -100, 100)
r = rng.randint(1, max(1, n // 2))
shape = A[3] if len(A) > 3 else "any"
k = {"one": 1, "half": max(1, n // 2), "any": r, "mid": max(1, n // 4)}[shape]
print(n, k)
print(*a)
