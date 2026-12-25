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


# Args: seed n m conn top [mode]. mode "privfirst": private roads are listed first, costs tie;
# "cheappriv": private roads are a little cheaper; "huge": costs near the top, the total passes 32 bits;
# "hub": every village joins one hub by a private road and a panchayat road of the same cost
n, m, conn = A[1], A[2], A[3]
if len(A) > 5:
    mode, top = A[5], A[4]
    if mode == "hub":
        out = []
        for i in range(2, n + 1):
            c = rng.randint(1, top)
            out += [(1, i, c, 1), (i, 1, c, 0)]
        out = out[:m]
        out.sort(key=lambda r: -r[3])
    else:
        out = []
        for u, v in edges(n, m, conn == 1):
            t = rng.randint(0, 1)
            if mode == "cheappriv":
                c = rng.randint(1, top) * 2 + (0 if t else 1)
            elif mode == "huge":
                c = top - rng.randrange(10)
            else:
                c = rng.randint(1, top)
            out.append((u, v, c, t))
        if mode == "privfirst":
            out.sort(key=lambda r: -r[3])
    print(n, len(out))
    for r in out:
        print(*r)
    sys.exit()
es = edges(n, m, conn == 1)
print(n, len(es))
for u, v in es:
    print(u, v, rng.randint(1, A[4]), rng.randint(0, 1))
