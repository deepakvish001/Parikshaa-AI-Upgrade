import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
B = 10**9
hs = []
if kind == "small":
    k = rng.randint(1, 3)
    hs = [(rng.randint(-4, 4), rng.randint(-4, 4), rng.randint(1, min(k, n))) for _ in range(n)]
elif kind == "one":
    w = rng.randint(1, n)
    hs = [(rng.randint(-B, B), rng.randint(-B, B), w) for _ in range(n)]
elif kind == "loner":
    hs = [(rng.choice((-B, B)), rng.choice((-B, B)), 1) for _ in range(n)]
    hs[rng.randrange(n)] = (rng.randint(-5, 5), rng.randint(-5, 5), min(2, n))
elif kind == "clusters":
    hs = []
    for i in range(n):
        if i % 2:
            hs.append((B - rng.randint(0, 5), -B + rng.randint(0, 5), 1))
        else:
            hs.append((-B + rng.randint(0, 5), B - rng.randint(0, 5), 1))
    hs[rng.randrange(n)] = (0, 0, min(2, n))
elif kind == "corners":
    hs = [(rng.choice((-B, B)), rng.choice((-B, B)), rng.randint(1, min(3, n))) for _ in range(n)]
elif kind == "distinct":
    hs = [(rng.randint(-B, B), rng.randint(-B, B), i + 1) for i in range(n)]
else:
    hs = [(rng.randint(-B, B), rng.randint(-B, B), rng.randint(1, min(4, n))) for _ in range(n)]
print(n)
for h in hs:
    print(*h)
