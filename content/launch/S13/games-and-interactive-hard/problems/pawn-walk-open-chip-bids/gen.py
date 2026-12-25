import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, n, m, t, kind = A[:5]
s = set()
def add(x, y):
    if x != y and 1 <= x <= n and 1 <= y <= n:
        s.add((x, y))
if kind == "line" or kind == "linehalf":
    for v in range(1, n):
        add(v, v + 1)
        add(v + 1, v)
elif kind == "oneway":
    for v in range(1, n):
        add(v, v + 1)
        if rng.random() < 0.5:
            add(v, rng.randint(1, n))
elif kind == "hub":
    for v in range(2, n):
        add(1, v)
        add(v, v + 1)
        add(v, rng.choice([1, v - 1]))
elif kind == "ring":
    k = max(1, n - 2)
    for v in range(1, k + 1):
        add(v, v % k + 1)
        if rng.random() < 0.3:
            add(v, rng.choice([n - 1, n]))
elif kind == "trap":
    # square n - 1 is a dead end, everybody else walks in a line in both directions
    for v in range(1, n - 1):
        add(v, v + 1 if v + 1 < n - 1 else n)
        add(v, v - 1 if v > 1 else n - 1)
if kind == "nogoal":
    for _ in range(m):
        add(rng.randint(1, n), rng.randint(1, max(1, n - 1)))
elif kind in ("random", "linehalf"):
    for _ in range(m):
        add(rng.randint(1, n), rng.randint(1, n))
elif kind == "near":
    for _ in range(m):
        x = rng.randint(1, n)
        add(x, x + rng.randint(-3, 4))
s = sorted(s)
rng.shuffle(s)
s = s[:6000]
print(n, len(s), t)
for e in s:
    print(*e)
