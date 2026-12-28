import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import math
seed, t, m, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    k = m if kind == "full" else rng.randint(1, m)
    while True:
        if kind == "low":
            a, b = round(rng.uniform(0.05, 0.12), 3), round(rng.uniform(0.05, 0.12), 3)
        elif kind == "skew":
            a, b = round(rng.uniform(0.05, 0.2), 3), round(rng.uniform(0.7, 1), 3)
            if rng.random() < 0.5:
                a, b = b, a
        elif kind == "same":
            a = b = round(rng.uniform(0.1, 1), 2)
        else:
            a, b = round(rng.uniform(0.1, 1), 3), round(rng.uniform(0.1, 1), 3)
        C = float("%.3e" % (10 ** rng.uniform(16, 27)))
        # parts of a sensible size at some point near a real run
        n0 = 10 ** rng.uniform(5, 12)
        d0 = C / 6 / n0
        P = float("%.4g" % (rng.uniform(0.1, 3) * n0 ** a))
        Q = float("%.4g" % (rng.uniform(0.1, 3) * d0 ** b))
        if not (0.01 <= P <= 1e6 and 0.01 <= Q <= 1e6):
            continue
        ln = (math.log10(a * P / (b * Q)) + b * math.log10(C / 6)) / (a + b)
        ld = math.log10(C / 6) - ln
        if 4 <= ln <= 14 and 3 <= ld <= 23:
            break
    E = 0.0 if rng.random() < 0.1 else round(rng.uniform(0.5, 3), 3)
    sizes = ["%.4g" % (10 ** min(15.9, max(2.1, ln + rng.uniform(-1.5, 1.5)))) for _ in range(k)]
    out += ["%s %s %s %s %s %.3e %d" % (E, repr(P), a, repr(Q), b, C, k), " ".join(sizes)]
print("\n".join(out))
