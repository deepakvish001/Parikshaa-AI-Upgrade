import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


kind, m, n, top = A[1], A[2], A[3], A[4]
if kind == "moments":
    base = [1, 5, 6]
    twin = [2, 3, 7]
    m = max(1, m // 3) * 3
    n = max(n, m)
    p = base * (m // 3)
    t = []
    while len(t) < n:
        d = rng.randint(0, 5)
        block = (twin if rng.random() < 0.7 else base) * (m // 3)
        rng.shuffle(block)
        t += [v + d for v in block]
    t = t[:n]
elif kind == "cycle":
    p = arr(m, 1, top)
    low = min(p)
    loop = p[:]
    rng.shuffle(loop)
    d = rng.randint(-low + 1, 3)
    t = [max(1, min(10**6, loop[i % m] + d)) for i in range(n)]
    for _ in range(rng.randint(0, 2) if n < 100 else 3):
        t[rng.randrange(n)] = rng.randint(1, top)
elif kind == "same":
    p = [rng.randint(1, top)] * m
    v = rng.randint(1, top)
    t = [v] * n
    for _ in range(rng.randint(0, 3)):
        t[rng.randrange(n)] = rng.randint(1, top)
elif kind == "plant":
    p = arr(m, 1, top)
    t = arr(n, 1, top)
    for _ in range(rng.randint(1, 4)):
        s = rng.randrange(n - m + 1)
        d = rng.randint(1 - min(p), top - max(p))
        block = [v + d for v in p]
        rng.shuffle(block)
        if rng.random() < 0.35:
            j = rng.randrange(m)
            block[j] = max(1, min(10**6, block[j] + rng.choice([-1, 1])))
        t[s:s + m] = block
elif kind == "two":
    p = [rng.choice([1, 2]) for _ in range(m)]
    t = [rng.choice([1, 2, 3]) for _ in range(n)]
else:
    p = arr(m, 1, top)
    t = arr(n, 1, top)
print(m, len(t))
print(*p)
print(*t)
