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


n, m, kind = A[1], A[2], A[3]
pairs = []
if kind == "random":
    pairs = edges(n, m)
elif kind == "forest":
    for i in range(2, n + 1):
        if rng.random() < 0.7:
            pairs.append((i, rng.randint(1, i - 1)))
elif kind == "pairs":
    p = perm(n)
    pairs = [(p[2 * i], p[2 * i + 1]) for i in range(min(m, n // 2))]
elif kind == "star":
    c = rng.randint(1, n)
    pairs = [(c, v) for v in range(1, n + 1) if v != c][:m]
elif kind == "bighub":
    # student 1 has most partners, none of them alone; a later student has a few lonely ones
    p = list(range(2, n + 1))
    rng.shuffle(p)
    c, leaves, rest = p[0], p[1:4], p[4:]
    for i in range(0, len(rest) - 1, 2):
        u, v = rest[i], rest[i + 1]
        pairs += [(1, u), (1, v), (u, v)]
    pairs = pairs[:max(0, m - len(leaves))] + [(c, x) for x in leaves]
elif kind == "clique":
    k = 1
    while k * (k + 1) // 2 <= m and k < n:
        k += 1
    pairs = [(i, j) for i in range(1, k + 1) for j in range(i + 1, k + 1)][:m]
elif kind == "twostars":
    half = (n - 2) // 2
    a, b = n, n - 1
    pairs = [(a, v) for v in range(1, half + 1)] + [(b, v) for v in range(half + 1, 2 * half + 1)]
rng.shuffle(pairs)
print(n, len(pairs))
for u, v in pairs:
    if rng.random() < 0.5:
        u, v = v, u
    print(u, v)
