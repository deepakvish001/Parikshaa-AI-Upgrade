import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])
# Args: seed n m k kind. Kinds: random, line, odd; parity (two sides, temple on the wrong one),
# lollipop (the only odd cycle is far past the temple), ring (one long odd ring).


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


n, m, k, kind = A[1], A[2], A[3], A[4]
if kind == "random":
    m = min(m, n * (n - 1) // 2)
    e = edges(n, m, False, False) if n > 1 else []
elif kind == "parity":
    seen = set()
    for v in range(2, n + 1):
        u = rng.randrange(1 + v % 2, v, 2)
        seen.add((u, v))
    while len(seen) < m:
        u, v = rng.randrange(1, n + 1, 2), rng.randrange(2, n + 1, 2)
        seen.add((u, v))
    e = sorted(seen)
    rng.shuffle(e)
elif kind == "lollipop":
    p = [1] + rng.sample(range(2, n), n - 2)
    p.insert(rng.randrange(1, 200, 2), n)
    e = [(p[i], p[i + 1]) for i in range(n - 1)] + [(p[n - 1], p[n - 3])]
    rng.shuffle(e)
elif kind == "ring":
    size = n if n % 2 else n - 1
    p = [1, n] + rng.sample(range(2, n), size - 2)
    e = [(p[i], p[(i + 1) % size]) for i in range(size)]
    rng.shuffle(e)
else:
    e = [(i, i + 1) for i in range(1, n)]
    if kind == "odd":
        e.append((1, 3))
    rng.shuffle(e)
print(n, len(e), k)
for a, b in e:
    print(a, b)
