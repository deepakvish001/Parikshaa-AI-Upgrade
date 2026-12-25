import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

r, c, p = A[1], A[2], A[3]
print(r, c)
dry = [rng.random() < 0.5 for _ in range(c)]
for i in range(r):
    print(*[0 if (dry[j] and rng.random() < p / 100) else rng.randint(1, 500) for j in range(c)])
