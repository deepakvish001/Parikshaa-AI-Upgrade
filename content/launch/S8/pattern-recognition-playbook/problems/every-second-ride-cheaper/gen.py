import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, D, top, mode = A[1], A[2], A[3], A[4], A[5]
rides = []
if mode == 1:
    for i in range(n - 1, 0, -1):
        rides.append((i, i + 1, rng.randint(1, top)))
else:
    if mode == 0:
        for i in range(2, n + 1):
            if len(rides) < m:
                rides.append((rng.randint(1, i - 1), i, rng.randint(1, top)))
    while len(rides) < m:
        x, y = rng.sample(range(1, n + 1), 2)
        rides.append((x, y, rng.randint(1, top)))
print(n, len(rides), D)
for row in rides:
    print(*row)
