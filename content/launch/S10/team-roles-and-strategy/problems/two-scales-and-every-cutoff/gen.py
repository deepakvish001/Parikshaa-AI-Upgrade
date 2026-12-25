import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
if kind == "loose":
    d = arr(n, 1, 9)
    c = [sum(d) + rng.randint(0, 5)] * n
elif kind == "tight":
    d, c = [], []
    load = [0, 0]
    for _ in range(n):
        x = rng.randint(1, 9)
        s = rng.randrange(2)
        load[s] += x
        d.append(x)
        c.append(load[s])
    order = list(range(n))
    rng.shuffle(order)
    d = [d[i] for i in order]
    c = [c[i] for i in order]
elif kind == "near":
    d = arr(n, 1, 9)
    t = 0
    c = []
    for x in d:
        t += x
        c.append(max(1, t // 2 + rng.randint(0, 6)))
elif kind == "bad":
    d = arr(n, 2, 9)
    c = arr(n, 1, max(2, 2 * n))
elif kind == "equal":
    x = rng.randint(1, 5)
    d = [x] * n
    c = [x * ((n + 1) // 2) + rng.choice([0, 0, -1, 2]) for _ in range(n)]
    c = [max(1, v) for v in c]
elif kind == "big":
    d = arr(n, 50, 100)
    s = sum(d)
    c = [rng.randint(s // 2 + 500, s) for _ in range(n)]
elif kind == "max":
    d = [100] * n
    c = [10**5] * n
elif kind == "exact":
    d = arr(n - n % 2, 90, 100)
    d = d[: len(d) // 2] * 2 + ([1] if n % 2 else [])
    s = sum(d)
    c = [(s + 1) // 2] * n
elif kind == "stairs":
    d = arr(n, 60, 100)
    t = 0
    c = []
    for x in d:
        t += x
        c.append(t // 2 + 100)
else:
    d = arr(n, 1, 9)
    c = arr(n, 1, max(3, 4 * n))
print(n)
print(*d)
print(*c)
