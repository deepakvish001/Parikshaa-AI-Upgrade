import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, m, k, kind = A[0], A[1], A[2], A[3], A[4]


def joined(T):
    seen, todo = {0}, [0]
    while todo:
        i = todo.pop()
        for j in range(len(T)):
            if T[i][j] and j not in seen:
                seen.add(j)
                todo.append(j)
    return len(seen) == len(T)


def mixed(w, moves):
    e = len(w)
    T = [[w[i] if i == j else 0 for j in range(e)] for i in range(e)]
    while True:
        for _ in range(moves):
            a, b = rng.sample(range(e), 2)
            x = rng.choice([j for j in range(e) if T[a][j]])
            y = rng.choice([j for j in range(e) if T[b][j]])
            if x != y:
                q = rng.randint(1, min(T[a][x], T[b][y]))
                T[a][x] -= q
                T[b][y] -= q
                T[a][y] += q
                T[b][x] += q
        if joined(T):
            return T


def ring(e, w, back, stay):
    order = list(range(e))
    rng.shuffle(order)
    T = [[0] * e for _ in range(e)]
    for i in range(e):
        a, b = order[i], order[(i + 1) % e]
        T[a][a] += stay
        T[a][b] += w - back - stay
        T[b][a] += back
    return T


out = [str(t)]
for _ in range(t):
    big = kind in ("full", "slow", "bigring")
    e = k if big else rng.randint(2, k)
    p = m if big else rng.randint(1, m)
    if kind in ("ring", "bigring"):
        w = 12
        tables = [ring(e, w, rng.choice([0, 0, 2, 6]), rng.choice([0, 0, 1, 4])) for _ in range(p)]
    elif kind == "slow":
        w = [1000] * e
        tables = []
        for q in range(p):
            T = [[0] * e for _ in range(e)]
            for i in range(e - 1):
                v = rng.randint(20, 60)
                T[i][i + 1] = T[i + 1][i] = v
            for i in range(e):
                T[i][i] = w[i] - sum(T[i])
            tables.append(T)
    else:
        w = [rng.randint(1, 1000 if big else 9) for _ in range(e)]
        tables = [mixed(w, 3 * e) for _ in range(p)]
        if kind == "mirror" and p > 1:
            tables[-1] = [list(col) for col in zip(*tables[0])]
    top = 100 if big else rng.choice([1, 5, 100])
    f = [rng.randint(-top, top) for _ in range(e)]
    if kind == "slow":
        f = [i - e // 2 for i in range(e)]
    if len(set(f)) == 1:
        f[0] += 1 if f[0] < top else -1
    out += ["%d %d" % (p, e), " ".join(map(str, f))]
    for T in tables:
        out += [" ".join(map(str, row)) for row in T]
print("\n".join(out))
