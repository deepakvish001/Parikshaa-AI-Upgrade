import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import_t, big = A[1], A[2]
print(import_t)
for _ in range(import_t):
    k = rng.randint(1, 5 if big < 100 else 100)
    step = k if k % 2 else k // 2
    m = step * rng.randint(1, max(1, big // step))
    if rng.random() < 0.6:
        a, b = m + rng.randint(0, big), m + rng.randint(0, big)
    else:
        a, b = rng.randint(0, m), rng.randint(0, m)
    print(k, m, a, b)
