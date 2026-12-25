import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

k, m = A[1], A[2]
print(k, m)
for _ in range(m):
    c = rng.randint(1, max(1, min(k, A[3])))
    kinds = rng.sample(range(1, k + 1), c)
    print(rng.randint(1, A[4]) * c, c, *kinds)
