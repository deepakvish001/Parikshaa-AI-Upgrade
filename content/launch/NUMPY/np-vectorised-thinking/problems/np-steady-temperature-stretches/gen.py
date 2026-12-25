import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, lo, hi, kind = A[1], A[2], A[3], A[4]
print(t)
for _ in range(t):
    n = rng.randint(lo, hi)
    w = rng.randint(1, min(n, 200))
    d = rng.randint(0, 6)
    if kind == "walk":
        a = [rng.randint(-5, 5)]
        for _ in range(n - 1):
            a.append(max(-1000, min(1000, a[-1] + rng.randint(-1, 1))))
    elif kind == "wide":
        w = rng.randint(min(n, 150), min(n, 200))
        d = rng.randint(1500, 2000)
        a = [rng.randint(-1000, 1000) for _ in range(n)]
    elif kind == "spike":
        w = rng.randint(min(n, 3), min(n, 40))
        a = [0] * n
        for _ in range(max(1, n // 30)):
            a[rng.randrange(n)] = rng.choice([-900, 900])
    else:
        a = [rng.randint(0, 6) for _ in range(n)]
        w = rng.randint(1, min(n, 4))
    print(n, w, d)
    print(*a)
