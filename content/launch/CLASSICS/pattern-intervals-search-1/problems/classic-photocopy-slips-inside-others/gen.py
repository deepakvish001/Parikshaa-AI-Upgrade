import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
slips = []
if kind in ("small", "dense"):
    top = 3 * n if kind == "small" else 6
    for _ in range(n):
        a = rng.randint(1, top)
        slips.append((a, a + rng.randint(0, 5)))
elif kind == "samestart":
    starts = [rng.randint(1, 1000) for _ in range(max(1, n // 6))]
    for _ in range(n):
        a = rng.choice(starts)
        slips.append((a, a + rng.randint(0, 40 if n < 100 else 100000)))
elif kind == "chain":
    w = 7 if n < 100 else 500
    step = 2 if n < 100 else 20
    slips = [(1 + step * i, 1 + step * i + w) for i in range(n)]
elif kind == "nested":
    mid = max(n + 5, 500000)
    slips = [(mid - i, mid + i) for i in range(n)]
elif kind == "identical":
    pool = [(1, 5), (2, 9), (4, 6)]
    slips = [rng.choice(pool) for _ in range(n)]
elif kind == "onebig":
    w = 20
    slips = [(2 + 20 * i, 2 + 20 * i + w) for i in range(n - 1)] + [(1, 3 + 20 * n)]
    if rng.random() < 0.5:
        slips[-1] = (1, slips[n // 2][1])
else:
    for _ in range(n):
        a = rng.randint(1, 10**6)
        slips.append((a, rng.randint(a, 10**6)))
rng.shuffle(slips)
print(n)
for a, b in slips:
    print(a, b)
