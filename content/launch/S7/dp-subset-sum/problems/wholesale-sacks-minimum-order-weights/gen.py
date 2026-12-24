import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, wlo, whi, amax, extra = A[1:7]
print(n, m)
for _ in range(n):
    a = rng.randint(1, amax)
    print(rng.randint(wlo, whi), a, min(100000, a + rng.randint(0, extra)))
