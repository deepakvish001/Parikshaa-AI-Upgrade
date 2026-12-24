import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

mr, mc = A[1], A[2]
r = rng.randint(1, mr)
c = rng.randint(1, mc)
if A[0] >= 40:
    r, c = mr, mc
print(r, c)
for _ in range(r):
    print(*[(-1 if rng.random() < 0.15 and A[0] < 50 else rng.randint(0, 1000 if A[0] >= 40 else 20)) for _ in range(c)])
