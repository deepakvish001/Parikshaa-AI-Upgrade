import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

def mat(r, c, s):
    return [" ".join("%.3f" % rng.uniform(-s, s) for _ in range(c)) for _ in range(r)]


seed, t, n, L, D0, H0 = A[:6]
kind = A[6]
out = [str(t)]
for _ in range(t):
    big = kind in ("spread", "tail")
    N = n if big else rng.randint(1, n)
    D, H = (D0, H0) if big else (rng.randint(1, D0), rng.randint(1, H0))
    if kind == "tail":
        lengths = [rng.randint(0, 6) for _ in range(N)]
        lengths[rng.randrange(N)] = L
    elif kind == "ties":
        few = [rng.randint(0, L), rng.randint(0, L)]
        lengths = [rng.choice(few) for _ in range(N)]
    elif kind == "rising":
        lengths = sorted(rng.randint(0, L) for _ in range(N))
    elif kind == "none":
        lengths = [0] * N
    elif kind == "same":
        lengths = [L] * N
    else:
        lengths = [rng.randint(0, L) for _ in range(N)]
    out += ["%d %d %d" % (N, D, H), " ".join(map(str, lengths))]
    out += [" ".join("%.2f" % rng.uniform(-2, 2) for _ in range(D)) for _ in range(sum(lengths))]
    out += mat(D, H, 1.0) + mat(H, H, 1.2 / H ** 0.5) + mat(1, H, 0.5)
print("\n".join(out))
