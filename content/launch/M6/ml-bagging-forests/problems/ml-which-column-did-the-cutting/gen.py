import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, d, b, depth, kind = A[0], A[1], A[2], A[3], A[4], A[5], A[6]
def num():
    return rng.randint(0, 10) if kind == "coarse" else rng.randint(0, 1000) / 100
def tree(dd):
    F, T, L, R = [], [], [], []
    keep = {"full": 0.97, "stumps": 0.3}.get(kind, 0.75)
    def grow(k, lo, hi):
        i = len(F)
        F.append(-1); T.append(0); L.append(-1); R.append(-1)
        if k < depth and len(F) < 480 and rng.random() < keep:
            j = rng.randrange(dd)
            F[i] = j
            a, z = lo[j], hi[j]
            T[i] = num() if kind == "coarse" else round(a + (z - a) * rng.uniform(0.2, 0.8), 2)
            low, high = list(lo), list(hi)
            high[j] = T[i]
            low[j] = T[i]
            L[i] = grow(k + 1, lo, high)
            R[i] = grow(k + 1, low, hi)
        return i
    grow(0, [0] * dd, [10] * dd)
    m = len(F)
    new = [0] + rng.sample(range(1, m), m - 1)
    f, th, l, r = [0] * m, [0] * m, [0] * m, [0] * m
    for i in range(m):
        k = new[i]
        f[k], th[k] = F[i], T[i]
        l[k] = new[L[i]] if L[i] != -1 else -1
        r[k] = new[R[i]] if R[i] != -1 else -1
    return f, th, l, r
out = [str(t)]
for _ in range(t):
    m = n if kind == "full" else rng.randint(1, n)
    dd = d if kind == "full" else rng.randint(1, d)
    bb = b if kind == "full" else rng.randint(1, b)
    X = [[num() for _ in range(dd)] for _ in range(m)]
    say = [rng.uniform(-6, 6) for _ in range(dd)]
    if kind == "same":
        y = [rng.choice([7, -100, 33])] * m
        if rng.random() < 0.5:
            y[0] += 1
    elif kind == "outlier":
        y = [rng.randint(-2, 2) for _ in range(m)]
        y[rng.randrange(m)] = 100
    else:
        y = [max(-100, min(100, round(sum(a * v for a, v in zip(say, x)) + rng.gauss(0, 5)))) for x in X]
    out.append("%d %d %d" % (m, dd, bb))
    out += [" ".join("%g" % v for v in x) for x in X]
    out.append(" ".join(map(str, y)))
    for _ in range(bb):
        c = [0] * m
        for _ in range(m):
            c[rng.randrange(m)] += 1
        out.append(" ".join(map(str, c)))
        tr = tree(dd)
        out.append(str(len(tr[0])))
        out += [" ".join("%g" % v for v in a) for a in tr]
print("\n".join(out))
