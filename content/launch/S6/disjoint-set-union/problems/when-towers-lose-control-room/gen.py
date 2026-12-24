import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, d, kind = A[1], A[2], A[3], A[4]
if kind == "chain":
    m = n - 1
    d = min(d, n - 1)
    pairs = [(i, i + 1) for i in range(1, n)]
    falls = list(range(n, n - d, -1))
else:
    d = min(d, n - 1)
    if kind == "tree":
        m = n - 1
        pairs = [(rng.randint(1, i - 1), i) for i in range(2, n + 1)]
    else:
        pairs = [(rng.randint(1, n), rng.randint(1, n)) for _ in range(m)]
    falls = rng.sample(range(2, n + 1), d)
print(n, m, d)
for a, b in pairs:
    print(a, b)
if d:
    print(*falls)
