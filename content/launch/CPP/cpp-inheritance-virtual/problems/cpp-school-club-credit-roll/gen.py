import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
print(n, q)
print(*[{"sports": 1, "music": 2, "monitor": 3}.get(kind, rng.randint(1, 3)) for _ in range(n)])
for _ in range(q):
    h = {"zero": 0, "max": 40}.get(kind, rng.choice([0, 1, 3, 4, 5]) if kind in ("edge", "music") else rng.randint(0, 40))
    print(1 if kind == "one" else rng.randint(1, n), h)
