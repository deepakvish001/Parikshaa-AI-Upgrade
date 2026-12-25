import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, pool, low = A[1], A[2], A[3]
items = []
seen = set()
while len(items) < pool:
    name = "".join(rng.choice("abcdefghijklmnopqrstuvwxyz") for _ in range(rng.randint(1, 10 if pool > 100 else 3)))
    if name not in seen:
        seen.add(name)
        items.append(name)
print(n)
for i in range(n):
    name = items[i] if pool >= n else rng.choice(items)
    name = "".join(c.upper() if rng.random() < 0.2 else c for c in name)
    q = rng.randint(low, 9) or 1
    print(name, q)
