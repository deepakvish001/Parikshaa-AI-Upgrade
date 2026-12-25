import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
t = {"tiny": rng.randint(1, 4), "big": 1000, "one": 1, "none": 5, "exact": 6, "leak": 8}[kind]
print(t)
for _ in range(t):
    hi = 10**9 if kind in ("big", "one") else 6
    start = rng.randint(0, hi)
    q = 50 if kind == "big" else 50000 if kind == "one" else 0 if kind == "none" else rng.randint(0, 7)
    s = start
    ms = []
    for _ in range(q):
        if kind == "exact" and s > 0 and rng.random() < 0.5:
            m = -s
        elif kind == "leak":
            m = -(s + rng.randint(1, 3))
        else:
            m = rng.randint(1, hi) * rng.choice([1, -1])
        if s + m >= 0:
            s += m
        ms.append(m)
    print(start, q, *ms)
