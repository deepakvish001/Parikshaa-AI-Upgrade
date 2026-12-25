import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, k, kind = A[1], A[2], A[3], A[4]
roads = []
def party():
    if kind == "onebig":
        return 1 if rng.random() < 0.7 else rng.randint(1, k)
    return rng.randint(1, k)
if kind in ("random", "onebig"):
    for _ in range(m):
        roads.append((rng.randint(1, n), rng.randint(1, n), party()))
elif kind == "path":
    for i in range(m):
        u = i % max(1, n - 1) + 1
        roads.append((u, min(n, u + 1), i % k + 1))
elif kind == "double":
    for i in range(m // 2):
        u = i % max(1, n - 1) + 1
        g = rng.randint(1, k)
        roads.append((u, min(n, u + 1), g))
        roads.append((u, min(n, u + 1), g % k + 1 if rng.random() < 0.5 else g))
elif kind == "star":
    for i in range(m):
        roads.append((1, i % n + 1, rng.randint(1, k)))
elif kind == "same":
    g = rng.randint(1, k)
    for i in range(m):
        roads.append((rng.randint(1, n), rng.randint(1, n), g))
rng.shuffle(roads)
print(n, len(roads), k)
for r in roads:
    print(*r)
