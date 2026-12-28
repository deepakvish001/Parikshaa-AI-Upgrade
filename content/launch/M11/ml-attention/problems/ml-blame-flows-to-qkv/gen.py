import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, m, d, p, kind = A[0], A[1], A[2], A[3], A[4], A[5], A[6]
out = [str(t)]


def rows(count, size, top):
    return [" ".join("%.2f" % rng.uniform(-top, top) for _ in range(size)) for _ in range(count)]


for _ in range(t):
    if kind in ("full", "loud"):
        nn, mm, dd, pp = n, m, d, p
    else:
        nn, mm, dd, pp = rng.randint(1, n), rng.randint(1, m), rng.randint(1, d), rng.randint(1, p)
    out.append("%d %d %d %d" % (nn, mm, dd, pp))
    top = {"full": 1.5, "loud": 10, "mix": 2, "silent": 2, "open": 3}[kind]
    if kind == "loud":
        sign = [[rng.choice([-10, 10]) for _ in range(dd)] for _ in range(3)]
        out += [" ".join(map(str, rng.choice(sign))) for _ in range(nn)]
        out += [" ".join(str(x if rng.random() < 0.97 else -x) for x in rng.choice(sign)) for _ in range(mm)]
    else:
        out += rows(nn + mm, dd, top)
    out += rows(mm, pp, 10)
    for _ in range(nn):
        share = {"full": 0.7, "loud": 0.8, "mix": 0.6, "silent": rng.choice([0, 0.5]), "open": 1}[kind]
        out.append("".join("1" if rng.random() < share else "0" for _ in range(mm)))
    out += rows(nn, pp, 10)
print("\n".join(out))
