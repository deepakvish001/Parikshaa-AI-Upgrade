import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

k, q, busy = A[1], A[2], A[3]
print(k, q)
pool = [rng.randint(1, k) for _ in range(busy)]
for _ in range(q):
    print(rng.choice("PPPRMM"), rng.choice(pool))
