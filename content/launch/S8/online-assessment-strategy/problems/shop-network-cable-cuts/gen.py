import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, q, shape = A[1], A[2], A[3], A[4]
print(n, m, q)
pairs = []
if shape == "star":
    pairs = [(1, i) for i in range(2, n + 1)]
elif shape == "tree":
    pairs = [(rng.randint(1, i - 1), i) for i in range(2, n + 1)]
while len(pairs) < m:
    a, b = rng.sample(range(1, n + 1), 2)
    pairs.append((a, b))
pairs = pairs[:m]
rng.shuffle(pairs)
for a, b in pairs:
    print(a, b)
print(*rng.sample(range(1, m + 1), q))
