import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, M, n, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
full = kind in ("full", "family")


def turn(grid):
    k = len(grid)
    return [[grid[k - 1 - c][r] for c in range(k)] for r in range(k)]


def stones(k):
    g = [[0] * k for _ in range(k)]
    many = rng.randint(0, min(3 if k > 1 else 0, k * k - 1)) if not kind == "full" else rng.randint(2, k * k - 2)
    for _ in range(many):
        g[rng.randrange(k)][rng.randrange(k)] = rng.choice([1, -1])
    if kind == "alike" and k > 1:
        g = [[0] * k for _ in range(k)]
        s = rng.choice([1, -1])
        for i in range(k):
            if rng.random() < 0.7:
                g[i][i] = s
            if rng.random() < 0.3:
                g[i][k - 1 - i] = -s
        if all(x for line in g for x in line):
            g[0][0] = 0
    return g


for _ in range(t):
    m = M if full else rng.randint(1, M)
    k = n if full else rng.randint(1 if kind == "mix" else 2, n)
    bases = [stones(k) for _ in range(max(1, m // (1 if kind == "full" else 6)))]
    out.append("%d %d" % (m, k))
    for i in range(m):
        g = bases[i] if kind == "full" and i < len(bases) and rng.random() < 0.8 else rng.choice(bases)
        for _ in range(rng.randrange(4)):
            g = turn(g)
        if rng.random() < 0.5:
            g = [line[::-1] for line in g]
        who = rng.choice([1, -1])
        won = rng.choice([1, 1, 0, -1])
        flat = [x * who for line in g for x in line]
        top = 1000 if full else rng.choice([1, 5, 60, 1000])
        tried = [0 if x or rng.random() < 0.5 else rng.randint(0, top) for x in flat] + [rng.choice([0, 0, rng.randint(0, top)])]
        if sum(tried) == 0:
            tried[-1] = 1
        out.append("%d %d %s" % (who, won, " ".join(map(str, flat))))
        out.append(" ".join(map(str, tried)))
print("\n".join(out))
