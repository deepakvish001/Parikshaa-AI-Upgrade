import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

most, top = A[1], A[2]
n = rng.randint(1, most)
if A[0] >= 40:
    n = most
print(n)
for _ in range(n):
    d = rng.randint(1, top)
    t = rng.randint(1, max(1, top // 2 + 1))
    if A[0] >= 50:
        d = rng.randint(top - 100, top)
        t = rng.randint(1, 100)
    print(t, d, rng.randint(1, 10**6 if A[0] >= 40 else 30))
