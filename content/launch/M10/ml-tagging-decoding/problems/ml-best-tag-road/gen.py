import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, k, kind = A[0], A[1], A[2], A[3], A[4]


def score(top):
    q = rng.randint(-4 * top, 4 * top)
    return "%.2f" % (q / 4)


out = [str(t)]
for _ in range(t):
    m = n if kind in ("full", "pull") else rng.randint(1, n)
    K = k if kind in ("full", "pull") else rng.randint(1, k)
    top = {"tie": 1, "full": 100, "pull": 100}.get(kind, 5)
    out.append("%d %d" % (m, K))
    out.append(" ".join(score(top) for _ in range(K)))
    out.append(" ".join(score(top) for _ in range(K)))
    for a in range(K):
        if kind == "tie":
            out.append(" ".join(rng.choice(["0.00", "0.00", "1.00"]) for _ in range(K)))
        else:
            out.append(" ".join(score(top) for _ in range(K)))
    for _ in range(m):
        if kind == "tie":
            out.append(" ".join(rng.choice(["0.00", "0.00", "1.00"]) for _ in range(K)))
        else:
            out.append(" ".join(score(4 if kind == "pull" else top) for _ in range(K)))
print("\n".join(out))
