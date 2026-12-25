import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
if kind in ("random", "tight", "loose"):
    w = arr(n, 1, 10**9)
    f = arr(n, 0, 10**9)
elif kind == "small":
    w = arr(n, 1, 5)
    f = arr(n, 0, 4)
elif kind == "same":
    w = [rng.choice([10**9, 7])] * n
    f = [w[0]] * n
elif kind == "pow":
    w = [1 << min(i, 29) for i in range(n)]
    rng.shuffle(w)
    f = list(w)
else:
    w = arr(n, 1, 10**9)
    f = [0] * n
pick = [i for i in range(n) if rng.random() < 0.5]
a = sum(w[i] for i in pick)
b = sum(f[i] for i in pick)
if kind == "tight" or kind == "pow" or kind == "same":
    limit, target = a, b
elif kind == "loose":
    limit, target = sum(w), rng.choice([0, 1])
elif kind == "small":
    limit, target = rng.randint(0, sum(w)), rng.randint(0, sum(f) + 1)
elif kind == "nofare":
    limit, target = sum(w) // 2, rng.choice([0, 0, 1])
else:
    limit, target = sum(w) // 2, sum(f) // 2
print(n, limit, target)
for x, y in zip(w, f):
    print(x, y)
