import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m = A[1], A[2]
broken = sorted(rng.sample(range(1, n), min(m, n - 1)))
print(n, len(broken))
if broken:
    print(*broken)
