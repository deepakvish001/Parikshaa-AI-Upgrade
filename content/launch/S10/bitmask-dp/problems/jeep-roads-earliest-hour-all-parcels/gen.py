import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, m, kind = A[1], A[2], A[3]
full = (1 << m) - 1
if kind in ("small", "random", "chain", "pairs", "fussy"):
    top = 6 if n <= 12 else 1000
    s = arr(m, 1, top)
    a = arr(m, 0, top)
else:
    s = arr(m, 1, 6)
    a = [0] * m
if kind in ("small", "random"):
    p = arr(n, 1, full)
elif kind == "chain":
    p = [(1 << rng.randint(1, m)) - 1 for _ in range(n)]
elif kind == "pairs":
    p = []
    for _ in range(n):
        j = rng.randrange(m)
        p.append(1 << j | 1 << ((j + 1) % m))
elif kind == "fussy":
    core = max(2, m // 2)
    p = []
    for _ in range(n):
        if rng.random() < 0.7:
            j = rng.randrange(core)
            p.append(1 << j | 1 << ((j + 1) % core))
        else:
            p.append(full)
elif kind == "slow":
    s = [10**9 - rng.randint(0, 3) for _ in range(m)]
    a = [10**9 - rng.randint(0, 3) for _ in range(m)]
    p = [1] * n
elif kind == "late":
    s = arr(m, 1, 10**9)
    a = arr(m, 0, 10**9)
    p = arr(n, 1, full)
elif kind == "none":
    p = arr(n, 1, full)
    p[rng.randrange(n)] = 0
else:
    s = [1] * m
    a = [0] * m
    p = [full] * n
print(n, m)
for x, y in zip(s, a):
    print(x, y)
print(*p)
