import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import math

seed, t, n, rounds, top, kind = A[0], A[1], A[2], A[3], A[4], A[5]
out = [str(t)]
for _ in range(t):
    m = n if kind == "full" else rng.randint(1, n)
    turns = rounds if kind == "full" else rng.randint(1, rounds)
    while True:
        a, b = rng.randint(5, 95), rng.randint(5, 95)
        if abs(a - b) >= 5:
            break
    ta, tb = rng.random(), rng.random()
    if kind == "full":
        a, b, ta, tb = 45, 55, 0.48, 0.52
    if kind == "ends":
        ta, tb = 0.0, 1.0
    if kind == "one":
        tb = ta
    out.append("%d %d %.2f %.2f %.2f" % (m, turns, a / 100, b / 100, rng.randint(5, 95) / 100))
    longs, totals = [], []
    for _ in range(m):
        calls = rng.randint(1, top) if rng.random() < 0.7 else rng.randint(1, 5)
        p = ta if rng.random() < 0.6 else tb
        s = round(rng.gauss(p * calls, math.sqrt(calls * p * (1 - p))))
        longs.append(min(calls, max(0, s)))
        totals.append(calls)
    out += [" ".join(map(str, longs)), " ".join(map(str, totals))]
print("\n".join(out))
