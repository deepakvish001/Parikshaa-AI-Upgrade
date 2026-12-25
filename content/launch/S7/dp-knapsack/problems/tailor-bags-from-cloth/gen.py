import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, L, low, top = A[1], A[2], A[3], A[4]
print(n, L)
for _ in range(n):
    w = rng.randint(low, top)
    print(w, rng.randint(1, 100000) if n > 20 else w * 3 + rng.randint(0, 6))
