import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
n = A[2]
if kind == "random":
    w = rng.randint(0, 6)
    k = rng.randint(1, 4)
    t = sorted(rng.randint(0, 20) for _ in range(n))
    rows = [(x, rng.randint(1, 3), rng.randint(1, 3), rng.randint(1, 3)) for x in t]
elif kind == "chain":
    w = rng.randint(1, 3)
    k = 3
    x = 0
    rows = []
    for _ in range(n):
        x += rng.choice([0, w, w, 1, w + 1])
        rows.append((x, 1, rng.randint(1, 2), 5))
elif kind == "ties":
    w = 0
    k = rng.randint(1, 5)
    rows = [(i, rng.randint(1, 3), rng.randint(1, 5), rng.choice([2, 4])) for i in range(n)]
elif kind == "large":
    w = rng.randint(0, 5000)
    k = rng.choice([1, 50, 100000])
    t = sorted(rng.randint(0, 1000000) for _ in range(n))
    rows = [(x, rng.randint(1, 200), rng.randint(1, 100000), rng.randint(1, 100000)) for x in t]
elif kind == "distinct":
    w = 1000000
    k = 100000
    rows = [(i, i + 1, i % 7 + 1, 100000) for i in range(n)]
elif kind == "rich":
    w = 0
    k = 3
    rows = [(i, rng.randint(1, 100000), rng.randint(1, 2), 100000) for i in range(n)]
elif kind == "taps":
    w = 1
    k = 10
    rows = [(i * 2, 7, 7, 100000) for i in range(n)]
elif kind == "onekey":
    w = 1000000
    k = 100000
    rows = [(0, 1, 1, i + 1) for i in range(n)]
elif kind == "crowd":
    w = 0
    k = 100000
    rows = [(0, i + 1, 1, 1) for i in range(n)]
else:
    w = 1000000
    k = 100000
    rows = [(i, i + 1, 100000 - i, rng.randint(1, 100000)) for i in range(n)]
print(n, k, w)
for r in rows:
    print(*r)
