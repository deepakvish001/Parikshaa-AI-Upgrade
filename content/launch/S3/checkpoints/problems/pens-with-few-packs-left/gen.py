import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

big, t = A[1], A[2]
print(t)
for _ in range(t):
    if big >= 10**8:
        m = rng.randint(big // 1000, big)
    else:
        m = rng.randint(1, max(1, big // 3))
    n = rng.randint(1, big)
    a = rng.randint(1, big)
    b = max(1, min(10**9, a * m + rng.randint(-2 * a, 2 * a))) if rng.random() < 0.7 else rng.randint(1, big)
    s = rng.randint(0, n // m + 2)
    print(n, a, m, b, s)
