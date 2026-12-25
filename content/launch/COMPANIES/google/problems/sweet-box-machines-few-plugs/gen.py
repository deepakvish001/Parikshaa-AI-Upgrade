import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind, n, scale, total = A[1], A[2], A[3], A[4]
k = rng.randint(1, n)
if kind == "rand":
    ms = [(rng.randint(1, scale), rng.randint(1, scale), rng.randint(0, scale)) for _ in range(n)]
elif kind == "cool":
    k = rng.randint(1, max(1, min(n, 3)))
    ms = [(rng.randint(1, max(1, scale // 3)), rng.randint(1, 2), rng.randint(scale // 2, scale)) for _ in range(n)]
elif kind == "burst":
    k = 1 + rng.randrange(max(1, n // 3))
    ms = []
    for i in range(n):
        if i % 2:
            ms.append((1, rng.randint(1, max(1, scale // 2)), scale))
        else:
            ms.append((max(2, scale // 3), scale, 0))
    rng.shuffle(ms)
elif kind == "same":
    one = (rng.randint(1, scale), rng.randint(1, scale), rng.randint(0, scale))
    ms = [one] * n
elif kind == "slow":
    k = 1
    ms = [(rng.randint(max(1, scale - 3), scale), 1, scale) for _ in range(n)]
elif kind == "norest":
    ms = [(rng.randint(1, scale), rng.randint(1, scale), 0) for _ in range(n)]
elif kind == "allk":
    k = n
    ms = [(rng.randint(1, scale), rng.randint(1, scale), rng.randint(0, scale)) for _ in range(n)]
print(n, k, total)
for t, b, r in ms:
    print(t, b, r)
