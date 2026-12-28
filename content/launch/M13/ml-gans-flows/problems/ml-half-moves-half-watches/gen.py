import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, m, d, L, kind = A[0], A[1], A[2], A[3], A[4], A[5], A[6]


def row(k, r):
    return " ".join("%.3f" % rng.uniform(-r, r) for _ in range(k))


out = [str(t)]
for _ in range(t):
    full = kind == "full"
    nn, mm, dd, LL = (n, m, d, L) if full else (rng.randint(1, n), rng.randint(1, m), rng.randint(1, d), rng.randint(1, L))
    cap = {"full": 0.5, "soft": 0.3, "strong": 2.0}.get(kind, rng.choice([0.5, 1.0, 1.5]))
    r = 1.5 / dd ** 0.5 if not full else 1.0 / dd
    out.append("%d %d %d %d %.2f" % (nn, mm, dd, LL, cap))
    for _ in range(LL):
        bias = 60 if kind == "strong" else 1
        out += [row(dd, r) for _ in range(dd)] + [row(dd, bias)]
        out += [row(dd, r) for _ in range(dd)] + [row(dd, 1)]
    out += [row(dd, 2) for _ in range(nn + mm)]
print("\n".join(out))
