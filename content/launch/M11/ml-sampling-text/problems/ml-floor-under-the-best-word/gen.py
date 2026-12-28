import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import math
from bisect import bisect_left
seed, t, n, q, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    m = n if kind == "full" else rng.randint(1, n)
    e = q if kind == "full" else rng.randint(1, q)
    if kind == "tie":
        s = [rng.randint(0, 3) / 2 for _ in range(m)]
    elif kind == "wide":
        s = [rng.randint(-100000, 100000) / 100 for _ in range(m)]
    elif kind == "high":
        s = [round(995 + rng.randint(-500, 500) / 100, 2) for _ in range(m)]
    else:
        s = [max(-1000.0, min(1000.0, round(rng.gauss(0, 4), 2))) for _ in range(m)]
    top = max(s)
    gap = sorted(top - x for x in s)
    out += ["%d %d" % (m, e), " ".join("%.2f" % x for x in s)]
    done = 0
    while done < e:
        T = rng.randint(1, 10000) / 100 if kind == "wide" else rng.randint(1, 400) / 100
        f = 1.0 if rng.random() < (0.35 if kind == "tie" else 0.1) else rng.choice([rng.randint(1, 990), rng.randint(1, 100)]) / 1000
        reach = T * math.log(1 / f)
        i = bisect_left(gap, reach)
        if f < 1 and any(abs(gap[j] - reach) < 2e-7 for j in (i - 1, i) if 0 <= j < m):
            continue
        out.append("%.2f %.3f %d" % (T, f, rng.randint(1, m)))
        done += 1
print("\n".join(out))
