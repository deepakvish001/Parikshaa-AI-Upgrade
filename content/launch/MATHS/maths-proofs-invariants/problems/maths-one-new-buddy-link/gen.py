import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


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


n, kind, top = A[1], A[2], A[3]
es = []
value = [0] * n


def put(a, b, k):
    value[a] += k
    value[b] += k


if kind in ("path", "bigpath"):
    es = [(i, i + 1) for i in range(n - 1)]
    if kind == "bigpath":
        value = [10**9 if i % 2 == 0 else -10**9 for i in range(n)]
        value[-1] = 10**9 - 1
    else:
        for a, b in es:
            put(a, b, rng.randint(-top, top))
        value[rng.randrange(n)] += rng.choice((1, 2))
else:
    cuts = sorted(rng.sample(range(1, n), min(n - 1, rng.randint(1, 3)))) if n > 1 else []
    if kind == "many":
        cuts = list(range(2, n, 2))
    blocks = [list(range(a, b)) for a, b in zip([0] + cuts, cuts + [n])]
    for block in blocks:
        have = set()
        for i in range(1, len(block)):
            have.add((block[rng.randrange(i)], block[i]))
        if len(block) > 2 and rng.random() < (0.5 if kind != "bip" else 0.0):
            a, b = sorted(rng.sample(block, 2))
            have.add((a, b))
        es.extend(sorted(have))
        for a, b in have:
            put(a, b, rng.randint(-top, top))
    spoil = rng.sample(range(len(blocks)), min(len(blocks), rng.choice((1, 2, 2, 2, 3))))
    if kind == "good":
        spoil = []
    size = rng.randint(1, 3)
    for number, j in enumerate(spoil):
        sign = rng.choice((-1, 1))
        value[rng.choice(blocks[j])] += sign * size
        if kind == "noise" and number:
            value[rng.choice(blocks[j])] += 1
if kind == "random":
    value = arr(n, -2, 2)
    es = edges(n, rng.randint(0, min(n * (n - 1) // 2, n + 1)), False, False)
    es = [(a - 1, b - 1) for a, b in es]
if kind == "lonely":
    es = [(i, i + 1) for i in range(2, n - 1)]
    value = [0] * n
    k = rng.randint(1, 3)
    value[0] = k
    value[1] = rng.choice((k, -k, k + 2))
rng.shuffle(es)
print(n, len(es))
print(*[max(-10**9, min(10**9, v)) for v in value])
for a, b in es:
    print(a + 1, b + 1)
