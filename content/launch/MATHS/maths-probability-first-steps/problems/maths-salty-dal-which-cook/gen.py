import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
w = [rng.randint(1, 1000) for _ in range(n)]
p = [rng.randint(0, 100) for _ in range(n)]
if kind == "small":
    w = [rng.randint(1, 4) for _ in range(n)]
    p = [rng.choice([0, 20, 50, 100]) for _ in range(n)]
elif kind == "sure":
    p = [rng.choice([0, 100]) for _ in range(n)]
elif kind == "heavy":
    w = [rng.randint(990, 1000) for _ in range(n)]
    p = [rng.randint(98, 100) for _ in range(n)]
elif kind == "light":
    w = [rng.randint(990, 1000) for _ in range(n)]
    p = [rng.randint(0, 2) for _ in range(n)]
elif kind == "equal":
    w = [rng.randint(1, 5)] * n
    p = [rng.choice([0, 25, 100])] * n
print(n, q)
print(*w)
print(*p)
for _ in range(q):
    if kind in ("heavy", "light", "wide"):
        l, r = rng.randint(1, max(1, n // 50)), rng.randint(n - n // 50, n)
    elif kind == "one":
        l = r = rng.randint(1, n)
    else:
        l, r = sorted((rng.randint(1, n), rng.randint(1, n)))
    s = 1 if kind == "heavy" else 0 if kind == "light" else rng.randint(0, 1)
    print(l, r, rng.randint(l, r), s)
