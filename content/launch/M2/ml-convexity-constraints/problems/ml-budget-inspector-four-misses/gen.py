import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, d, m, p, K, kind = A[0], A[1], A[2], A[3], A[4], A[5], A[6]
out = [str(t)]


def show(row):
    return " ".join("%.2f" % z for z in row)


def times(M, x):
    return [sum(a * b for a, b in zip(row, x)) for row in M]


for _ in range(t):
    if kind == "full":
        n, k, e, r = d, m, p, K
    else:
        n, k, e, r = rng.randint(1, d), rng.randint(0, m), rng.randint(0, p), rng.randint(1, K)
    if kind == "loose":
        k = e = 0
    M = [[rng.randint(-2, 2) for _ in range(n)] for _ in range(rng.randint(1, min(n, 6)))]
    Q = [[sum(row[i] * row[j] for row in M) for j in range(n)] for i in range(n)]
    if kind != "even":
        for i in range(n):
            for j in range(i):
                z = rng.choice([0, 1, -2, 0.5])
                Q[i][j] += z
                Q[j][i] -= z
    x = [rng.randint(-4, 4) for _ in range(n)]
    L = [[rng.randint(-3, 3) for _ in range(n)] for _ in range(k)]
    E = [[rng.randint(-3, 3) for _ in range(n)] for _ in range(e)]
    u = [rng.choice([0, 0, 1, 2.5, 4]) for _ in range(k)]
    v = [rng.choice([-3, -1.5, 0, 2]) for _ in range(e)]
    b = [s if z > 0 else s + rng.choice([0, 0.25, 1, 5]) for s, z in zip(times(L, x), u)]
    f = times(E, x)
    q = [0.0] * n
    for j in range(n):
        q[j] = -sum((Q[i][j] + Q[j][i]) * x[i] for i in range(n)) / 2
        q[j] -= sum(u[i] * L[i][j] for i in range(k)) + sum(v[i] * E[i][j] for i in range(e))
    out += ["%d %d %d %d" % (n, k, e, r)] + [show(row) for row in Q] + [show(q)]
    out += [show(row + [z]) for row, z in zip(L, b)] + [show(row + [z]) for row, z in zip(E, f)]
    for _ in range(r):
        a, g, h = x[:], u[:], v[:]
        for _ in range(rng.choice([0, 0, 1, 1, 2])):
            what = rng.randint(0, 3)
            if what == 0:
                a[rng.randrange(n)] += rng.choice([-1, 1, 0.01, -0.25])
            if what == 1 and k:
                g[rng.randrange(k)] = rng.choice([-1, -0.01, 0, 3])
            if what == 2 and e:
                h[rng.randrange(e)] += rng.choice([-2, 0.01, 1])
            if what == 3 and k:
                g = [z + rng.choice([0, 1, 2]) for z in g]
        out.append(show(a + g + h))
print("\n".join(out))
