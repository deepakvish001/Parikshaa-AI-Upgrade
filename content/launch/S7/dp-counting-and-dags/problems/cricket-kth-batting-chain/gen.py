import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind, k = A[1], A[2], A[3]
pairs = set()
if kind == "ladder":
    for u in range(1, n):
        pairs.add((u, u + 1))
        if u + 2 <= n:
            pairs.add((u, u + 2))
else:
    for _ in range(A[4]):
        u = rng.randint(1, n - 1)
        pairs.add((u, min(n, u + rng.randint(1, 3 if kind == "near" else n))))
pairs = sorted(pairs)
rng.shuffle(pairs)
print(n, len(pairs), k)
for u, v in pairs:
    print(u, v)
