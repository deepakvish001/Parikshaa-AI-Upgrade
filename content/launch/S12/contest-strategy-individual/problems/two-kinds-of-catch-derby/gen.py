import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
small = n <= 100
a = rng.randint(1, 4) if small else rng.randint(1, 100)
b = a + (rng.randint(1, 5) if small else rng.randint(1, 100))
fish = [(rng.randint(1, 2), rng.randint(0, 5 if small else 1000)) for _ in range(n)]
total = sum(a if k == 1 else b for k, _ in fish)
limit = rng.randint(1, total + 2)
if kind == "onekind":
    fish = [(1, s) for _, s in fish]
elif kind == "slippysmall":
    fish = [(k, (s + 5 if small else rng.randint(800, 1000))) if k == 1 else (k, rng.randint(0, 1)) for k, s in fish]
    limit = max(1, total * 2 // 3)
elif kind == "all":
    limit = total
elif kind == "none":
    limit = max(1, a - 1)
elif kind == "noslip":
    fish = [(k, 0) for k, _ in fish]
elif kind == "full":
    a, b = 1, 2
    limit = n
    fish = [(1 + i % 2, rng.randint(0, 1000)) for i in range(n)]
elif kind == "big":
    a, b = 99999, 100000
    limit = 10**9
print(n, limit, a, b)
for k, s in fish:
    print(k, s)
