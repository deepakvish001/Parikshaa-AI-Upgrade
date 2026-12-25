import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
if kind == "same":
    r = [rng.randint(1, 1000000)] * n
elif kind == "distinct":
    r = rng.sample(range(1, max(n * 3, 10)), n)
elif kind == "down":
    r = [1000000 - i for i in range(n)]
elif kind == "pairs":
    base = rng.sample(range(1, 1000001), (n + 1) // 2)
    r = (base + base)[:n]
    rng.shuffle(r)
elif kind == "high":
    r = [rng.randint(999990, 1000000) for _ in range(n)]
else:
    r = [rng.randint(1, max(2, n // 2 + 1)) for _ in range(n)]
print(n)
if n:
    print(*r)
