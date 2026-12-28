import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]


def cost(zero, top):
    return -1 if rng.random() < zero else rng.randint(0, top)


out = [str(t)]
for _ in range(t):
    full = kind in ("full", "long")
    S, M = (50, 20) if full else (rng.randint(1, 4), rng.randint(1, 3))
    m = n if full else rng.randint(1, n)
    zero = {"zero": 0.45, "tie": 0.1, "mix": 0.15, "full": 0.2, "long": 0.02}[kind]
    top = {"zero": 3, "tie": 1, "mix": 9, "full": 20000, "long": 1}[kind]
    start = [cost(zero, top) for _ in range(S)]
    move = [[cost(zero, top) for _ in range(S)] for _ in range(S)]
    see = [[cost(zero, top) for _ in range(M)] for _ in range(S)]
    if kind == "long":
        see = [[v if v < 0 else v + 150 for v in r] for r in see]
    out.append("%d %d %d" % (S, M, m))
    out += [" ".join(map(str, r)) for r in [start] + move + see]
    out.append(" ".join(str(rng.randrange(M)) for _ in range(m)))
print("\n".join(out))
