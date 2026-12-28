import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]


def show(v):
    s = ("%.8f" % v).rstrip("0").rstrip(".")
    return "0" if s in ("-0", "") else s


for i in range(t):
    m = n if kind == "full" else rng.randint(1, n)
    if kind == "full":
        E, M = rng.choice([(4, 3), (5, 10), (3, 4), (8, 7), (5, 2)])
    elif kind == "wide":
        E, M = rng.randint(5, 8), rng.randint(1, 10)
    else:
        E, M = rng.randint(2, 4), rng.randint(1, 4)
    bias = 2 ** (E - 1) - 1
    x = []
    for _ in range(m):
        how = rng.choice(["any", "tie", "low", "next", "big"]) if kind in ("mix", "full", "wide") else kind
        p = rng.randint(max(-12, 1 - bias), min(15, 2 ** E - 1 - bias))
        step = 2.0 ** (p - M)
        if how == "tie" and p - M - 1 >= -8:
            v = 2.0 ** p + (rng.randint(0, 2 ** M - 1) + 0.5) * step
            if rng.random() < 0.3 and -bias - M >= -8:
                v = (rng.randint(0, 2 ** M) + 0.5) * 2.0 ** (1 - bias - M)
        elif how == "low":
            v = rng.uniform(0, 1.2) * 2.0 ** (1 - bias)
        elif how == "next":
            v = 2.0 ** (p + 1) - rng.uniform(0, 0.6) * step
        elif how == "big":
            v = 2.0 ** min(16, 2 ** E - bias) * rng.uniform(0.8, 1.5)
        else:
            v = 2.0 ** p * rng.uniform(1, 2)
        v = min(v, 100000)
        x.append(show(v if rng.random() < 0.5 else -v))
    out += ["%d %d %d" % (m, E, M), " ".join(x)]
print("\n".join(out))
