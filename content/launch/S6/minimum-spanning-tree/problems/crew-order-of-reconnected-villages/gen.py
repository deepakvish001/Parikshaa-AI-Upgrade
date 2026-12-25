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


# Args: seed n m conn top [mode]. mode "star": the depot reaches every village at one cost, listed
# from the largest number; "line": a long line whose costs fall going away from the depot;
# "huge": costs near the top, the total passes 32 bits
n, m, conn = A[1], A[2], A[3]
if len(A) > 5:
    mode, top = A[5], A[4]
    if mode == "star":
        print(n, n - 1, 1)
        for v in range(n, 1, -1):
            print(1, v, top)
    elif mode == "line":
        print(n, n - 1, 1)
        for i in range(1, n):
            print(i, i + 1, max(1, top - i))
    else:
        es = edges(n, m, conn == 1)
        print(n, len(es), rng.randint(1, n))
        for u, v in es:
            print(u, v, top - rng.randrange(10))
    sys.exit()
es = edges(n, m, conn == 1)
print(n, len(es), rng.randint(1, n))
for u, v in es:
    print(u, v, rng.randint(1, A[4]))
