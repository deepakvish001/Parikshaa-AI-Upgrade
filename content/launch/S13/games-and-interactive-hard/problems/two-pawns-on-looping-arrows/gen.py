import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, n, m, kind = A[:4]
s = set()
def add(x, y):
    if x != y and 1 <= x <= n and 1 <= y <= n and len(s) < 40000:
        s.add((x, y))
R = lambda: rng.randint(1, n)
if kind == "random":
    for _ in range(m):
        add(R(), R())
elif kind == "downhill":
    for _ in range(m):
        x, y = R(), R()
        add(max(x, y), min(x, y))
elif kind == "mixed":
    # mostly downhill, a few arrows back up
    for _ in range(m):
        x, y = R(), R()
        if rng.random() < 0.85:
            x, y = max(x, y), min(x, y)
        add(x, y)
elif kind == "back":
    # every spot sees some smaller ones, many arrows return
    for v in range(2, n + 1):
        for _ in range(rng.randint(1, 2)):
            u = rng.randint(max(1, v - 6), v - 1)
            add(v, u)
            if rng.random() < 0.3:
                add(u, v)
elif kind == "ring":
    for v in range(1, n + 1):
        add(v, v % n + 1)
        if rng.random() < 0.1:
            add(v, R())
elif kind in ("ladder", "hub"):
    # spots 1..k have values 0..k-1
    k = 1
    while (k + 1) * (k + 2) // 2 <= m and k + 2 < n:
        k += 1
    for v in range(2, k + 1):
        for u in range(1, v):
            add(v, u)
    if kind == "hub":
        # one endless spot that sees all values, and everybody else points to it
        for u in range(1, k + 1):
            add(k + 1, u)
        add(k + 1, k + 2)
        add(k + 2, k + 1)
        for v in range(k + 3, n + 1):
            add(v, k + 1)
    else:
        for v in range(k + 1, n + 1):
            add(v, rng.randint(1, k))
            add(v, rng.randint(1, n))
elif kind == "twins":
    # endless spots with several arrows to equal values
    h = max(2, n // 2)
    for v in range(2, h + 1):
        add(v, rng.randint(1, v - 1))
    for v in range(h + 1, n + 1):
        add(v, v + 1 if v < n else h + 1)
        for _ in range(3):
            add(v, rng.randint(1, h))
s = sorted(s)
rng.shuffle(s)
print(n, len(s))
for e in s:
    print(*e)
