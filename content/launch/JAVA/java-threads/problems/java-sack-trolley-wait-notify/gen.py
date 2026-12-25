import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

c, q, kind = A[1], A[2], A[3]
if kind == "one":
    c = 1
print(c, q)
size, porters, loaders = 0, 0, 0
for i in range(q):
    m = 8 if kind == "crowd" else 1 if kind == "single" else rng.randint(1, 8)
    w = 7 if kind == "same" else rng.randint(1, 100)
    if porters:
        op = "T"
    elif loaders:
        op = "P"
    else:
        p = {"puts": 0.8, "takes": 0.2}.get(kind, 0.5)
        op = "P" if rng.random() < p else "T"
    if op == "P":
        print("P", m, w)
        direct = min(loaders, m)
        fit = min(m - direct, c - size)
        loaders -= direct
        size += fit
        porters = m - direct - fit
    else:
        print("T", m)
        served = min(m, size + porters)
        freed = min(porters, served)
        size += freed - served
        porters -= freed
        loaders = m - served
