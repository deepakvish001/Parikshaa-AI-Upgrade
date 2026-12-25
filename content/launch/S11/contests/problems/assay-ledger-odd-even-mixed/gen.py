import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, kind = A[1], A[2], A[3]
truth = [rng.randint(0, 1) for _ in range(n)]
print(n, m)
for i in range(m):
    if kind == "single":
        g = [0] * n
        g[rng.randrange(n)] = 1
    elif kind == "pairs" or kind == "chain":
        g = [0] * n
        a = i % n if kind == "chain" else rng.randrange(n)
        g[a] = 1
        g[(a + 1) % n if kind == "chain" else rng.randrange(n)] = 1
    elif kind == "stairs":
        a = i % n
        g = [1 if j >= a else 0 for j in range(n)]
    elif kind == "late":
        g = [rng.randint(0, 1) for _ in range(n)]
        g[0] = 0 if i < m - 1 else 1
    elif kind == "sparse":
        g = [1 if rng.random() < 2 / n else 0 for _ in range(n)]
    elif kind == "full":
        g = [1] * n
    else:
        g = [rng.randint(0, 1) for _ in range(n)]
    p = sum(a * b for a, b in zip(g, truth)) % 2
    if kind in ("noisy", "single", "full") and rng.random() < 0.3:
        p ^= 1
    if kind in ("sparse", "pairs") and rng.random() < 0.05:
        p ^= 1
    print("".join(map(str, g)), p)
