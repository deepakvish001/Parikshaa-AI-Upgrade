import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind, n, m, W = A[1], A[2], A[3], A[4]
if kind == "path":
    roads = [(v - 1, v) for v in range(2, n + 1)]
elif kind == "random":
    roads = []
else:
    roads = [(rng.randint(1, v - 1), v) for v in range(2, n + 1)]
while len(roads) < m:
    roads.append((rng.randint(1, n), rng.randint(1, n)))
rng.shuffle(roads)
print(n, len(roads))
for u, v in roads:
    w = rng.randint(0, W)
    s = rng.randint(0, w) if rng.random() < 0.7 else rng.randint(0, w // 10)
    print(u, v, w, s)
