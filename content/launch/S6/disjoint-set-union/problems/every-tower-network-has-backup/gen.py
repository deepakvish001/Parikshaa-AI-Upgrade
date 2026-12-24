import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, kind = A[1], A[2], A[3]
if kind == "chain":
    g, gens = 1, [1]
    m = min(m, n - 1)
else:
    g = rng.randint(max(1, n // 3), n) if kind == "many" else rng.randint(1, max(1, n // 4))
    gens = rng.sample(range(1, n + 1), g)
print(n, g, m)
print(*gens)
for i in range(m):
    if kind == "chain":
        print(i + 1, i + 2)
    else:
        print(rng.randint(1, n), rng.randint(1, n))
