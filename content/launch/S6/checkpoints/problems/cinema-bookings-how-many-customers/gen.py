import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

mode = A[1]
if mode == 0:
    n = rng.randint(1, 10)
    hi = rng.randint(2, 7)
    rows = [(rng.randint(1, hi), rng.randint(1, hi)) for _ in range(n)]
elif mode == 1:
    n = 50000
    hi = rng.choice([30000, 60000, 200000])
    rows = [(rng.randint(1, hi), rng.randint(1, hi)) for _ in range(n)]
else:
    n = 50000
    rows = [((i + 1) // 2 + 1, i // 2 + 1) for i in range(n)]
print(n)
for p, c in rows:
    print(p, c)
