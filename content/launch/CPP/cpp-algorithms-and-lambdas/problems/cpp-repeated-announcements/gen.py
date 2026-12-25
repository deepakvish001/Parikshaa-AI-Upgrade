import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n = A[1]
kind = A[2]
out = [str(n)]
prev = (1, 1)
for i in range(n):
    if kind == "same":
        cur = (99999, 20)
    elif kind == "alt":
        cur = (5, 1 + i % 2)
    elif kind == "two":
        cur = (rng.randint(1, 2), rng.randint(1, 2))
    elif kind == "runs":
        cur = prev if rng.random() < 0.7 else (rng.randint(1, 3), rng.randint(1, 3))
    elif kind == "distinct":
        cur = (1 + i % 99999, rng.randint(1, 20))
    elif kind == "onetrain":
        cur = (7, rng.randint(1, 3))
    elif kind == "head":
        cur = (4, 4) if i < n * 3 // 4 else (1 + i % 99999, 1)
    else:
        cur = (rng.randint(1, 99999), rng.randint(1, 20))
    prev = cur
    out.append(f"{cur[0]} {cur[1]}")
print("\n".join(out))
