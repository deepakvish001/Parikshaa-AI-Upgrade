import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, m, n, k, kind = A[0], A[1], A[2], A[3], A[4], A[5]


def solve(G, g):
    s = len(g)
    M = [G[i][:] + [g[i]] for i in range(s)]
    for i in range(s):
        p = max(range(i, s), key=lambda r: abs(M[r][i]))
        M[i], M[p] = M[p], M[i]
        if abs(M[i][i]) < 1e-6:
            return None
        for r in range(s):
            if r != i:
                f = M[r][i] / M[i][i]
                M[r] = [a - f * b for a, b in zip(M[r], M[i])]
    return [M[i][s] / M[i][i] for i in range(s)]


def make():
    big = kind == "full"
    p = m if big else rng.randint(1, m)
    q = n if big else rng.randint(1, n)
    if kind == "twin":
        q = max(q, 2)
    free = q - 1 if kind == "twin" else q
    p = max(p, free + (0 if kind == "exact" else 1))
    top = 1000 if big else rng.choice([4, 9, 60])
    cols = [[rng.randint(-top, top) for _ in range(p)] for _ in range(free)]
    if kind != "raw" and free > 1:
        cols[0] = [1] * p
        if rng.random() < 0.5:
            cols[1] = [abs(v) for v in cols[1]]
    w = [rng.randint(-9, 9) for _ in range(free)]
    y = [sum(cols[j][i] * w[j] for j in range(free)) for i in range(p)]
    if kind != "exact":
        y = [v + rng.randint(-top, top) for v in y]
    nul = [0] * q
    if kind == "twin":
        a, b = rng.randrange(free), rng.randrange(free)
        f, g = rng.choice([1, 2, -1]), rng.choice([0, 1])
        cols.append([f * cols[a][i] + g * cols[b][i] for i in range(p)])
        nul[a] += f
        nul[b] += g
        nul[free] = -1
    G = [[float(sum(x * z for x, z in zip(cols[i], cols[j]))) for j in range(q)] for i in range(q)]
    h = [float(sum(x * z for x, z in zip(cols[i], y))) for i in range(q)]
    yy = sum(v * v for v in y)
    best = solve([r[:free] for r in G[:free]], h[:free])
    if best is None or yy == 0 or max(abs(v) for v in best) > 9000 or max(max(map(abs, c)) for c in cols) > 1000:
        return None
    best += [0.0] * (q - free)

    def ratio(c):
        r = 0.0
        for j in range(q):
            if G[j][j] > 0:
                r = max(r, (h[j] - sum(G[j][z] * c[z] for z in range(q))) ** 2 / G[j][j] / yy)
        return r

    rows, share = [], 0.0 if kind == "nobody" else rng.choice([0.3, 0.6])
    for _ in range(k if big else rng.randint(1, k)):
        c = best[:]
        if rng.random() < share:
            if kind == "twin":
                s = rng.randint(-4, 4)
                c = [a + s * b for a, b in zip(c, nul)]
        else:
            step = rng.choice([-1, 1]) * rng.uniform(0.05, 2)
            j = rng.randrange(q)
            c[j] += step
            if kind != "raw" and free > 1 and j > 0 and rng.random() < 0.6:
                c[0] -= step * sum(cols[j]) / p
        c = ["%.9f" % v for v in c]
        r = ratio([float(v) for v in c])
        if 1e-11 < r < 1e-6:
            c = ["%.9f" % v for v in best]
        if ratio([float(v) for v in c]) > 1e-11 and ratio([float(v) for v in c]) < 1e-6:
            return None
        rows.append(" ".join(c))
    return ["%d %d %d" % (p, q, len(rows))] + [" ".join(str(cols[j][i]) for j in range(q)) + " " + str(y[i]) for i in range(p)] + rows


out = [str(t)]
for _ in range(t):
    case = None
    for _ in range(60):
        case = make()
        if case:
            break
    out += case or ["1 1 1", "2 6", "3"]
print("\n".join(out))
