import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, k, kind = A[1], A[2], A[3]
arcs = []
if kind == "wrap":
    for _ in range(k):
        l = rng.randint(max(1, n - n // 4), n)
        r = rng.randint(1, max(1, n // 4))
        arcs.append((l, r))
elif kind == "same":
    l = rng.randint(1, n)
    r = rng.randint(1, n)
    arcs = [(l, r)] * k
elif kind == "short":
    for _ in range(k):
        l = rng.randint(1, n)
        arcs.append((l, (l - 1 + rng.randint(0, min(2, n - 1))) % n + 1))
elif kind == "tight":
    w = max(1, min(n, 5))
    for _ in range(k):
        l = (n - 3 + rng.randint(0, 2)) % n + 1
        arcs.append((l, (l - 1 + rng.randint(0, w - 1)) % n + 1))
elif kind == "big":
    r = 1
    arcs = [(n, r)] * k
else:
    arcs = [(rng.randint(1, n), rng.randint(1, n)) for _ in range(k)]
print(n, k)
for l, r in arcs:
    print(l, r)
