import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
idx = list(range(n))
if kind == "random":
    rng.shuffle(idx)
elif kind == "reversed":
    idx.reverse()
elif kind == "left":
    idx = [(i - 1) % n for i in range(n)]
elif kind == "right":
    idx = [(i + 1) % n for i in range(n)]
elif kind == "one":
    order = list(range(n))
    rng.shuffle(order)
    for i in range(n):
        idx[order[i]] = order[(i + 1) % n]
elif kind == "pairs":
    order = list(range(n))
    rng.shuffle(order)
    for i in range(0, n - 1, 2):
        idx[order[i]], idx[order[i + 1]] = order[i + 1], order[i]
elif kind == "tail":
    part = idx[n // 2:]
    rng.shuffle(part)
    idx[n // 2:] = part
hi = rng.choice([1, 3, 1000000]) if n <= 100 else 1000000
print(n)
print(*[rng.randint(0, hi) for _ in range(n)])
print(*idx)
