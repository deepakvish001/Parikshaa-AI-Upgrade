import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
print(n, q)
if kind == "zero":
    charge = [0] * n
else:
    charge = [rng.randint(0, 5 if kind == "tiny" else 1000000) for _ in range(n)]
print(*charge)
for _ in range(q):
    i = rng.randint(1, n)
    top = 2 if kind in ("tiny", "zero") else 1000
    print(i, rng.randint(0, top), rng.randint(0, top))
