import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, d, h, k, kind = A[0], A[1], A[2], A[3], A[4], A[5]
out = [str(t)]


def value(span):
    if kind == "small":
        return str(rng.randint(-3, 3))
    if kind == "dead" and rng.random() < 0.4:
        return "0"
    return "%.3ge%d" % (rng.choice([-1, 1]) * rng.uniform(1, 9.9), rng.randint(-span, span))


for _ in range(t):
    D, H, K = (d, h, k) if kind in ("full", "huge") else (rng.randint(1, d), rng.randint(1, h), rng.randint(1, k))
    span = {"full": 1, "huge": 0, "wide": 30}.get(kind, 1)
    out.append("%d %d %d" % (D, H, K))
    out.append(" ".join(str(rng.randint(1, 3)) for _ in range(H)))
    zero_in = [kind == "dead" and rng.random() < 0.25 for _ in range(H)]
    zero_out = [kind == "dead" and rng.random() < 0.25 for _ in range(H)]
    up = [rng.randint(35, 58) if kind == "huge" else 0 for _ in range(H)]
    down = [rng.randint(-50, 58) if kind == "huge" else 0 for _ in range(H)]

    def one(zero, move):
        if zero:
            return "0"
        x = value(span)
        return "%.3ge%d" % (rng.choice([-1, 1]) * rng.uniform(1, 9.9), move) if move else x

    for j in range(H):
        out.append(" ".join(one(zero_in[j], up[j]) for _ in range(D)))
    out.append(" ".join(one(zero_in[j], up[j]) for j in range(H)))
    for _ in range(K):
        out.append(" ".join(one(zero_out[j], down[j]) for j in range(H)))
print("\n".join(out))
