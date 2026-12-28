import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import math
seed, t, kind = A[0], A[1], A[2]


def best(E, P, al, Q, be, L, T):
    K = L - E
    lo = math.log(P / K) / al
    hi = math.log(P * (al + be) / (be * K)) / al
    for _ in range(80):
        mid = (lo + hi) / 2
        r = K - P * math.exp(-al * mid)
        ld = (math.log(Q) - math.log(r)) / be
        q = al * P * math.exp(-al * mid) / (be * r)
        if ld > 600:
            lo = mid
            continue
        if 6 * math.exp(ld) * (1 - q) + 2 * T > 0:
            hi = mid
        else:
            lo = mid
    r = K - P * math.exp(-al * hi)
    return hi / math.log(10), (math.log10(Q) - math.log10(r)) / be, r / K


out = [str(t)]
for _ in range(t):
    for _ in range(1000):
        E = 0.0 if rng.random() < 0.1 else round(rng.uniform(0, 4), 3)
        if kind == "same":
            al = be = round(rng.uniform(0.1, 1), 2)
        else:
            al, be = round(rng.uniform(0.1, 1), 3), round(rng.uniform(0.1, 1), 3)
        P = float("%.4g" % 10 ** rng.uniform(0, 6))
        Q = float("%.4g" % 10 ** rng.uniform(0, 6))
        K = round(rng.uniform(0.01, 5), 3) if kind != "near" else round(rng.uniform(0.01, 0.1), 3)
        L = round(E + K, 3)
        if kind == "zero" or rng.random() < 0.1:
            T = 0.0
        elif kind == "heavy":
            T = float("%.4g" % 10 ** rng.uniform(14, 20))
        else:
            T = float("%.4g" % 10 ** rng.uniform(3, 18))
        if L - E < 0.01:
            continue
        ln, ld, share = best(E, P, al, Q, be, L, T)
        if share >= 0.002 and -5 <= ln <= 30 and -5 <= ld <= 30:
            break
    out.append("%s %s %s %s %s %s %s" % (E, repr(P), al, repr(Q), be, L, repr(T)))
print("\n".join(out))
