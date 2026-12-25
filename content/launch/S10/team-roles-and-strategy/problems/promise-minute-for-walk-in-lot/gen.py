import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, q, kind = A[1], A[2], A[3]
if kind == "zero":
    d = arr(n, 1, 5)
    c = []
    t = 0
    for v in d:
        t += v
        c.append(t)
    xs = arr(q, 1, 8)
elif kind == "bad":
    d = arr(n, 2, 6)
    c = arr(n, 1, max(1, 2 * n))
    xs = arr(q, 1, 8)
elif kind == "same":
    d = arr(n, 1, 4)
    c = [sum(d) + rng.randint(0, 5)] * n
    xs = arr(q, 1, 8)
elif kind == "loose":
    d = arr(n, 1, 10000)
    t = 0
    c = []
    for v in d:
        t += v
        c.append(t + rng.randint(0, 200000))
    xs = arr(q, 1, 200000)
elif kind == "stair":
    d = [10000] * n
    c = [10001 * (i + 1) for i in range(n)]
    xs = [rng.randint(n - n // 20 - 1, n) for _ in range(q)]
elif kind == "max":
    d = [10000] * n
    c = [10**9] * n
    xs = [10**9 - rng.randint(0, 3) for _ in range(q)]
elif kind == "late":
    d = arr(n, 1, 10000)
    total = sum(d)
    c = [total + rng.randint(0, 10) for _ in range(n)]
    xs = arr(q, 11, 10**9)
else:
    d = arr(n, 1, 5)
    t = 0
    c = []
    for v in d:
        t += v
        c.append(max(1, t + rng.randint(0, 7)))
    xs = arr(q, 1, 10)
order = list(range(n))
rng.shuffle(order)
print(n, q)
print(*[d[i] for i in order])
print(*[c[i] for i in order])
print(*xs)
