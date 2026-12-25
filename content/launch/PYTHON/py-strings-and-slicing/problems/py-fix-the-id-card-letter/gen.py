import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

m, q, kind = A[1], A[2], A[3]
alpha = "ABCDE0123"
print("".join(rng.choice(alpha) for _ in range(m)))
print(q)
for i in range(1, q + 1):
    v = rng.randint(0, i - 1)
    if kind == "chain":
        v = i - 1
    elif kind == "root":
        v = 0
    if kind == "neg":
        p = rng.randint(-m, -1)
    elif kind == "out":
        p = rng.choice([m, -m - 1, m + rng.randint(0, 20), -m - rng.randint(1, 20), 1000, -1000])
        p = max(-1000, min(1000, p))
    elif kind == "edge":
        p = rng.choice([0, -1, m - 1, -m, m, -m - 1])
    elif kind == "pos":
        p = rng.randint(0, m - 1)
    else:
        p = rng.randint(-m - 3, m + 2)
    print(v, p, rng.choice(alpha))
