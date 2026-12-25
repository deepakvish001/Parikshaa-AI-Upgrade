import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
a = list(range(1, n)) + [0]
if kind == "random":
    rng.shuffle(a)
elif kind == "sorted":
    pass
elif kind in ("pairs", "pairsgap"):
    for i in range(0, n - 2, 2):
        a[i], a[i + 1] = a[i + 1], a[i]
    if kind == "pairsgap":
        a[-1], a[0] = a[0], a[-1]
elif kind == "onecycle":
    a = [i % (n - 1) + 1 for i in range(1, n)] + [0]
elif kind == "gapcycle":
    p = list(range(n))
    rng.shuffle(p)
    nxt = [0] * n
    for i in range(n):
        nxt[p[i]] = p[(i + 1) % n]
    a = [(x + 1) % n for x in nxt]
elif kind == "reverse":
    a = list(range(n - 1, 0, -1)) + [0]
elif kind == "gapfirst":
    a = [0] + list(range(1, n))
else:
    b = a[:]
    for _ in range(rng.randrange(1, 4)):
        i, j = rng.randrange(n), rng.randrange(n)
        b[i], b[j] = b[j], b[i]
    a = b
print(n)
print(*a)
