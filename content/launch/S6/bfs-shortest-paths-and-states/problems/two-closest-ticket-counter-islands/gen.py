import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])
# Args: seed n m k kind. Kinds: random, line, ends; spread (counters far apart on a line, the last
# two listed are one closer), star (k long arms with a counter at each end, one arm shorter),
# split (every counter in its own part), dense (random with a tree inside).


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


n, m, k, kind = A[1], A[2], A[3], A[4]
if kind == "random":
    m = min(m, n * (n - 1) // 2)
    e = edges(n, m, False, False) if n > 1 else []
elif kind == "dense":
    e = edges(n, m, True, False)
else:
    p = perm(n)
    e = [(p[i], p[i + 1]) for i in range(n - 1)]
    rng.shuffle(e)
if kind == "spread":
    gap = (n - 1) // k
    at = [i * gap for i in range(k)]
    at[-1] -= 1
    counters = [p[i] for i in at]
elif kind == "star":
    p = perm(n)
    e, counters = [], []
    size = (n - 1) // k
    for arm in range(k):
        last = p[0]
        part = p[1 + arm * size : 1 + (arm + 1) * size]
        if arm == k - 1:
            part = part[:-1]
        for v in part:
            e.append((last, v))
            last = v
        counters.append(last)
    rng.shuffle(e)
elif kind == "split":
    p = perm(n)
    size = n // k
    e = [(p[i], p[i + 1]) for i in range(n - 1) if (i + 1) % size or i + 1 >= size * k]
    rng.shuffle(e)
    counters = [p[i * size + rng.randrange(size)] for i in range(k)]
else:
    counters = rng.sample(range(1, n + 1), k)
if kind == "ends":
    counters = [p[0], p[-1]]
print(n, len(e), len(counters))
print(*counters)
for a, b in e:
    print(a, b)
