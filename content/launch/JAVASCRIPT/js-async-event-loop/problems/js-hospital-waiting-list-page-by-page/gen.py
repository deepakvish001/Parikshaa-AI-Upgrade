import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

p, size, q, kind = A[1], A[2], A[3], A[4]
print(p)
total, made = 0, []
for i in range(p):
    c = size if kind == "full" else 0 if kind == "gaps" and i % 3 != 2 else 0 if kind == "none" else rng.randint(0, size)
    c = min(c, 2000 - total)
    total += c
    made.append(c)
    print(c, *["n%d_%d" % (i, j) for j in range(c)])
print(q)
if kind == "all":
    ks = [10000] * q
elif kind in ("full", "edges"):
    sums = [sum(made[:i]) for i in range(1, p + 1)]
    ks = [max(0, rng.choice(sums) + rng.choice([-1, 0, 0, 1])) for _ in range(q)]
else:
    ks = [rng.randint(0, total + 1) for _ in range(q)]
print(*ks)
