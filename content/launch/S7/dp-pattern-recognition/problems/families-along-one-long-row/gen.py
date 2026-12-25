import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

top, fams = A[1], A[2]
n = rng.randint(max(1, top // 2), top)
m = rng.randint(1, max(1, (n + 1) // 2))
family = [rng.randint(1, fams) for _ in range(m)]
want = [rng.randint(1, n) for _ in range(m)]
if A[0] >= 50:
    n, m = 2000, 1000
    family = list(range(1, m + 1))
    want = [rng.randint(1, n) for _ in range(m)]
print(n, m)
print(*family)
print(*want)
