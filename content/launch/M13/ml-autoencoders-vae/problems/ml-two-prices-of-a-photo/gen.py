import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, R, n, d, k, b, kind = A
out = [str(t)]


def rows(count, size, f):
    return [" ".join("%.3f" % f() for _ in range(size)) for _ in range(count)]


for _ in range(t):
    if kind == "full":
        RR, nn, dd, kk, bb = R, n, d, k, b
    else:
        RR, nn, dd, kk, bb = [rng.randint(1, v) for v in (R, n, d, k, b)]
    out.append("%d %d %d %d %d" % (RR, nn, dd, kk, bb))
    if kind in ("binary", "sharp"):
        out += rows(nn, dd, lambda: rng.randint(0, 1))
    else:
        out += rows(nn, dd, rng.random)
    seen = []
    for _ in range(RR):
        if kind == "twins" and seen and rng.random() < 0.6:
            block = rng.choice(seen)
        else:
            top = rng.choice([30, 200, 1000]) if kind == "sharp" else rng.choice([0.5, 2, 6])
            far = rng.choice([0.1, 1, 3])
            block = rows(nn, dd, lambda: rng.uniform(-top, top)) + rows(nn, kk, lambda: rng.uniform(-far, far))
            low = -30 if kind == "sharp" else -far
            block += rows(nn, kk, lambda: rng.uniform(low, far))
        seen.append(block)
        out += block
    out += rows(1, bb, lambda: rng.choice([0, 1, round(rng.random() * 0.5, 3), round(rng.uniform(1, 8), 3)]))
print("\n".join(out))
