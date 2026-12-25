import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def edges(n, m, connected=False, directed=False):
    # m different edges on nodes 1..n, no self loops
    seen, out = set(), []
    if connected:
        p = list(range(1, n + 1))
        rng.shuffle(p)
        for i in range(1, n):
            u, v = p[i], p[rng.randint(0, i - 1)]
            seen.add((u, v) if directed else (min(u, v), max(u, v)))
            out.append((u, v))
    top = n * (n - 1) if directed else n * (n - 1) // 2
    m = min(m, top)
    while len(out) < m:
        u, v = rng.randint(1, n), rng.randint(1, n)
        key = (u, v) if directed else (min(u, v), max(u, v))
        if u == v or key in seen:
            continue
        seen.add(key)
        out.append((u, v))
    rng.shuffle(out)
    return out


# Args: seed n m conn share top [mode]. share: percent of signed roads. mode "huge": costs near the
# top, the total passes 32 bits; "loops": signed roads crowd a small group and form many loops;
# "alone": many signed roads but one village has no road, so the answer is -1
n, m, conn, share = A[1], A[2], A[3], A[4]
if len(A) > 6:
    mode, top = A[6], A[5]
    out = []
    if mode == "loops":
        for i in range(2, n + 1):
            out.append((i, rng.randint(1, i - 1), rng.randint(1, top), 0))
        while len(out) < m:
            u, v = rng.sample(range(1, 201), 2)
            out.append((u, v, rng.randint(1, top), 1))
        rng.shuffle(out)
    else:
        for u, v in edges(n - 1 if mode == "alone" else n, m, True):
            c = rng.randint(1, top) if mode == "alone" else top - rng.randrange(10)
            out.append((u, v, c, 1 if rng.randint(1, 100) <= share else 0))
    print(n, len(out))
    for r in out:
        print(*r)
    sys.exit()
es = edges(n, m, conn == 1)
print(n, len(es))
for u, v in es:
    print(u, v, rng.randint(1, A[5]), 1 if rng.randint(1, 100) <= share else 0)
