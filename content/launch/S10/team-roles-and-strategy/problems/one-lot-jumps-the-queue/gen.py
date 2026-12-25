import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
if kind == "allfit":
    d = arr(n, 1, 5)
    c = []
    t = 0
    for x in d:
        t += x
        c.append(t + rng.randint(0, 6))
elif kind == "none":
    d = arr(n, 5, 9)
    c = arr(n, 1, 4)
elif kind == "exact":
    d = arr(n, 1, 3)
    c = []
    t = 0
    for x in d:
        t += x
        c.append(max(1, t + rng.choice([0, 0, -x, 3])))
elif kind == "bigfirst":
    d = arr(n, 1, 3)
    d[0] = 30 if n < 1000 else 10000
    total = sum(d)
    c = []
    t = 0
    for x in d:
        t += x
        c.append(max(1, t - d[0] + rng.randint(0, 3)))
elif kind == "lateone":
    d = arr(n, 1, 4)
    c = []
    t = 0
    for x in d:
        t += x
        c.append(t + rng.randint(0, 4))
    j = rng.randrange(n)
    c[j] = d[j] + rng.randint(0, 2)
elif kind == "large":
    d = arr(n, 1, 10000)
    c = []
    t = 0
    for x in d:
        t += x
        c.append(max(1, t + rng.randint(-10000, 10000)))
elif kind == "max":
    d = [10000] * n
    c = [10**9] * n
elif kind == "tight":
    d = arr(n, 1, 10000)
    c = []
    t = 0
    for x in d:
        t += x
        c.append(t + rng.choice([0, 9999, 10000, 10001]))
    for _ in range(max(1, n // 50)):
        j = rng.randrange(n)
        c[j] = 10000
else:
    d = arr(n, 1, 5)
    c = arr(n, 1, 3 * n + 2)
print(n)
print(*d)
print(*c)
