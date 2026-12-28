import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, d, m, kind = A[0], A[1], A[2], A[3], A[4], A[5]
out = [str(t)]


def row(size, top, whole=False):
    if kind == "digits":
        return " ".join(str(rng.randint(0 if top == 10 else -1, min(top, 9))) for _ in range(size))
    if whole:
        return " ".join(str(rng.randint(-top, top)) for _ in range(size))
    return " ".join("%.2f" % rng.uniform(-top, top) for _ in range(size))


for _ in range(t):
    if kind in ("one", "many", "every", "digits"):
        nn, dd, mm = n, d, m
    else:
        nn, dd, mm = rng.randint(1, n), rng.randint(1, d), rng.randint(1, m)
    p = {"one": 0.0, "digits": 0.0, "many": 0.01, "every": 1.0, "mix": 0.3, "long": 0.0, "whole": 0.2}[kind]
    out.append("%d %d %d" % (nn, dd, mm))
    out.append(" ".join("1" if i == 0 or rng.random() < p else "0" for i in range(nn)))
    out += [row(dd, 5, kind == "whole") for _ in range(2 * nn)]
    out += [row(mm, 10, kind == "whole") for _ in range(nn)]
print("\n".join(out))
