import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

m, n, gap, dmax = A[1], A[2], A[3], A[4]
print(m, n)
t = 1
for _ in range(n):
    t += rng.randint(0, gap)
    print(t, rng.randint(1, m), rng.randint(1, dmax))
