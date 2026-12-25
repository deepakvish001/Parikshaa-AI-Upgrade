import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

T, n, kind = A[1], A[2], A[3]
big = 10**6
def interval():
    l = rng.randint(1, T)
    if kind == "short":
        return l, min(T, l + rng.randint(0, 3))
    if kind == "long":
        return rng.randint(1, max(1, T // 4)), rng.randint(max(1, 3 * T // 4), T)
    r = rng.randint(1, T)
    return min(l, r), max(l, r)
def profit():
    if kind == "loss":
        return -rng.randint(1, big)
    if kind == "small":
        return rng.randint(-5, 9)
    if kind == "equal":
        return 7
    if kind == "huge":
        return big - rng.randint(0, 3)
    return rng.randint(-big // 3, big)
jobs = [interval() + (profit(),) for _ in range(n)]
if kind == "ratio":
    jobs = [(l, r, max(1, min(big, (r - l + 1) * 4000 + rng.randint(-500, 500)))) for l, r, v in jobs]
take = [rng.random() < 0.5 for _ in range(n)]
load = [0] * T
for (l, r, v), t in zip(jobs, take):
    if t:
        for d in range(l - 1, r):
            load[d] += 1
slack = 0 if kind in ("tight", "small", "equal") else rng.randint(0, 3)
if kind == "loose":
    lo, hi = [0] * T, [n] * T
elif kind == "upper":
    lo, hi = [0] * T, [rng.randint(0, max(1, n // 4)) for _ in range(T)]
elif kind in ("ratio", "one"):
    lo = [0] * T
    hi = [1] * T
    if kind == "one":
        lo = [min(1, x) if rng.random() < 0.3 else 0 for x in load]
elif kind == "wild":
    lo = [rng.randint(0, max(1, n // 3)) if rng.random() < 0.4 else 0 for _ in range(T)]
    hi = [min(300, x + rng.randint(0, max(1, n // 3))) for x in lo]
else:
    lo = [max(0, x - slack) for x in load]
    hi = [min(300, x + slack) for x in load]
    if kind == "broken":
        d = rng.randrange(T)
        cover = sum(1 for l, r, v in jobs if l - 1 <= d < r)
        lo[d] = hi[d] = min(300, cover + 1)
print(T, n)
print(*lo)
print(*hi)
for job in jobs:
    print(*job)
