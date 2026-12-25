import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


m, W, kind = A[1], A[2], A[3]
small = W <= 40
top = 9 if small else 10**6
print(m, W)
budget = 10**4
for i in range(m):
    if kind == "full" or kind == "rich":
        size = W
    elif kind == "tiny":
        size = rng.randint(1, max(1, W // 10))
    else:
        size = rng.randint(1, W)
    s = rng.randint(1, min(size, 4 if small else 160))
    cuts = sorted(rng.sample(range(1, size), s - 1)) if s > 1 else []
    loads = [b - a for a, b in zip([0] + cuts, cuts + [size])]
    if kind == "flat":
        rates = [rng.randint(1, top)] * s
    elif kind == "rich":
        rates = sorted(arr(s, top - 3, top), reverse=True)
    else:
        rates = sorted(arr(s, 0, top), reverse=True)
    value = sum(a * b for a, b in zip(loads, rates))
    if kind == "nofee":
        fee = 0
    elif kind == "dear":
        fee = min(10**9, value + rng.randint(0, 5))
    elif kind == "rich":
        fee = rng.randint(0, 100)
    else:
        fee = min(10**9, rng.randint(value // 6, value // 2 + 1))
    print(fee, s, *[v for pair in zip(loads, rates) for v in pair])
