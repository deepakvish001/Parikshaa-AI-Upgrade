import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, d, b, q, depth, kind = A[0], A[1], A[2], A[3], A[4], A[5], A[6], A[7]
full = kind == "full"
def num():
    if kind in ("coarse", "corners"):
        return rng.choice([0, 10]) if kind == "corners" else rng.randint(0, 4)
    return rng.randint(0, 1000) / 100
def u():
    v = rng.randrange(1000000) * 10 + rng.choice([1, 3, 7, 9])
    return "0.%07d" % v
out = [str(t)]
for _ in range(t):
    m = n if full else rng.randint(1, n)
    dd = d if full else rng.randint(1, d)
    bb = b if full else rng.randint(1, b)
    qq = q if full else rng.randint(1, q)
    deep = depth if full else rng.randint(min(depth, 1), depth)
    least = 5 if full else rng.randint(2, 4)
    K = min(2 * m - 1, 2 ** (deep + 1) - 1)
    X = [[num() for _ in range(dd)] for _ in range(m)]
    if kind == "flat":
        for x in X:
            x[0] = X[0][0]
    if kind == "twins" and dd > 1:
        for x in X:
            x[1] = x[0]
    if kind == "corners":
        y = [20 if sum(v > 5 for v in x[:2]) % 2 else -20 for x in X]
    elif kind == "two":
        y = [rng.choice([0, 50]) for _ in X]
    else:
        say = [rng.uniform(-6, 6) for _ in range(dd)]
        y = [max(-100, min(100, round(sum(a * v for a, v in zip(say, x)) + rng.gauss(0, 4)))) for x in X]
    out.append("%d %d %d %d %d %d %d" % (m, dd, bb, K, qq, deep, least))
    out += [" ".join("%g" % v for v in x) for x in X]
    out.append(" ".join(map(str, y)))
    out += [" ".join(u() for _ in range(dd)) for _ in range(bb * K)]
    out += [" ".join("%g" % num() for _ in range(dd)) for _ in range(qq)]
print("\n".join(out))
