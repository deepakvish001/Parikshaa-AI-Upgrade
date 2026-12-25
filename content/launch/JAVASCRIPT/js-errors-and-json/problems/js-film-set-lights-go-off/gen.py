import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q = max(1, A[1])
kind = A[2]
limit = rng.randint(1, 100)
print(q, limit)
for i in range(q):
    if kind == "edge":
        m = max(1, min(100, limit + rng.randint(-1, 1)))
    elif kind == "long":
        m = rng.randint(min(100, limit + 1), 100)
    elif kind == "short":
        m = rng.randint(1, limit)
    else:
        m = rng.randint(1, 100)
    if kind == "power":
        how = rng.choice(["power", "power", "ok"])
    else:
        how = rng.choice(["ok", "blur", "power"])
    print(m, how)
