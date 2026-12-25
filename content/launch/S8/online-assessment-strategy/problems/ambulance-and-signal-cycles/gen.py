import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, shape, top = A[1], A[2], A[3], A[4]
print(n, m)
roads = []
if shape == "chain":
    roads = [(i, i + 1) for i in range(n - 1, 0, -1)]
elif shape == "tree":
    roads = [(rng.randint(1, i - 1), i) for i in range(2, n + 1)]
while len(roads) < m:
    a, b = rng.sample(range(1, n + 1), 2)
    if shape == "chain" and abs(a - b) > 1:
        b = a - 1 if a > 1 else 2
    roads.append((a, b))
for a, b in roads[:m]:
    print(a, b, rng.randint(1, top), rng.randint(1, top), rng.randint(0, top))
