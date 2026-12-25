import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

k, kind = A[1], A[2]
print(k)
for i in range(k):
    m = {"full": 100, "none": 0}.get(kind, rng.randint(0, 6))
    hi = {"full": 1000, "zero": 0}.get(kind, 20)
    print(m, *[rng.randint(0, hi) for _ in range(m)])
