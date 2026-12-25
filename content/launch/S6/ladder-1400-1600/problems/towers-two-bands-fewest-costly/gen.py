import random
import sys

# Args: seed n m kind (kind: rand, split, chain, stars, oddlate, bigstar, ring)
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


n, m, kind = A[1], A[2], A[3]
if kind == "chain":
    print(n, n - 1)
    for i in range(n - 1, 0, -1):
        print(i, i + 1)
elif kind in ("stars", "oddlate", "bigstar", "ring"):
    es = []
    if kind == "stars":
        # small groups whose centre is sometimes the lowest and sometimes the highest number
        s = 1
        while s + 5 <= n:
            k = rng.randint(3, 6)
            c = rng.choice([s, s + k - 1])
            es += [(c, v) for v in range(s, s + k) if v != c]
            s += k
    elif kind == "oddlate":
        es = [(i, i + 1) for i in range(1, n - 101)]
        es += [(i, i + 1) for i in range(n - 100, n)] + [(n, n - 100)]
    elif kind == "bigstar":
        es = [(1, i) for i in range(2, n + 1)]
    else:
        p = list(range(1, n + 1))
        rng.shuffle(p)
        es = [(p[i - 1], p[i]) for i in range(n)]
    rng.shuffle(es)
    print(n, len(es))
    for u, v in es:
        print(u, v)
else:
    if kind == "rand":
        es = edges(n, m)
    else:
        side = [rng.randint(0, 1) for _ in range(n)]
        side[0], side[1] = 0, 1
        left = [i + 1 for i in range(n) if side[i] == 0]
        right = [i + 1 for i in range(n) if side[i] == 1]
        seen = set()
        while len(seen) < min(m, len(left) * len(right)):
            seen.add((rng.choice(left), rng.choice(right)))
        es = sorted(seen)
        rng.shuffle(es)
    print(n, len(es))
    for u, v in es:
        print(u, v)
