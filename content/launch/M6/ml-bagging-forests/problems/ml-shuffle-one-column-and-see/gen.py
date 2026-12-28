import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, d, b, r, depth, kind = A[0], A[1], A[2], A[3], A[4], A[5], A[6], A[7]
def num():
    return rng.randint(0, 10) if kind == "coarse" else rng.randint(0, 1000) / 100
def tree(dd):
    F, T, L, R, V = [], [], [], [], []
    def grow(k):
        i = len(F)
        F.append(-1); T.append(0); L.append(-1); R.append(-1); V.append(rng.randint(-1000, 1000) / 100)
        if k < depth and (kind == "full" or k == 0 or rng.random() < 0.7):
            F[i] = 0 if kind == "first" else rng.randrange(dd)
            T[i] = num()
            L[i] = grow(k + 1)
            R[i] = grow(k + 1)
        return i
    grow(0)
    return F, T, L, R, V
out = [str(t)]
for _ in range(t):
    m = n if kind == "full" else rng.randint(1, n)
    dd = d if kind == "full" else rng.randint(1, d)
    X = [[num() for _ in range(dd)] for _ in range(m)]
    if kind == "flat":
        for row in X:
            row[0] = X[0][0]
    trees = [tree(dd) for _ in range(b if kind == "full" else rng.randint(1, b))]
    y = []
    for x in X:
        s = 0
        for F, T, L, R, V in trees:
            k = 0
            while L[k] != -1:
                k = L[k] if x[F[k]] <= T[k] else R[k]
            s += V[k]
        y.append(s / len(trees) + rng.gauss(0, 1))
    if kind == "wrongy":
        rng.shuffle(y)
    rr = rng.randint(1, r)
    out.append("%d %d %d %d" % (m, dd, len(trees), rr if kind != "full" else r))
    out += [" ".join("%g" % v for v in x) for x in X]
    out.append(" ".join("%.2f" % v for v in y))
    for _ in range(rr if kind != "full" else r):
        o = list(range(m))
        rng.shuffle(o)
        out.append(" ".join(map(str, o)))
    for tr in trees:
        out.append(str(len(tr[0])))
        out += [" ".join("%g" % v for v in a) for a in tr]
print("\n".join(out))
