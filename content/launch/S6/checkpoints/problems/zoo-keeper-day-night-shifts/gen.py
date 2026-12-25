import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def perm(n):
    p = list(range(1, n + 1))
    rng.shuffle(p)
    return p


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


n, kind = A[1], A[2]
if kind == "chain":
    print(n, n - 1)
    print("".join("DN"[i % 2] for i in range(n)))
    for i in range(1, n):
        print(i, i + 1)
else:
    m = A[3]
    lab = perm(n)
    out = []
    if n > 1:
        for u, v in edges(n, m):
            out.append((lab[min(u, v) - 1], lab[max(u, v) - 1]))
    if kind == "circle" and out:
        u, v = out[0]
        out.append((v, u))
    print(n, len(out))
    print("".join(rng.choice("DN") for _ in range(n)))
    for u, v in out:
        print(u, v)
