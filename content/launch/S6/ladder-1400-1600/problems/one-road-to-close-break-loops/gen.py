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


# Args: seed n m kind. kind is rand, ring, back, dag, or one of the shaped kinds:
#   fan      one shared path and several ways back: only the shared roads are good
#   chords   one long ring with a few forward shortcuts: only the roads no shortcut skips
#   twoloops two separate rings with one-way roads between them: the answer is 0 roads
#   eight    two rings that share only one town: the answer is 0 roads
#   inside   one ring in the middle of a large loop-free map: every ring road is good
def shaped(n, m, kind):
    es = []
    if kind == "fan":
        cut = n // 2
        es = [(i, i + 1) for i in range(1, cut)]
        rest = list(range(cut + 1, n + 1))
        k = rng.randint(3, 5)
        for j in range(k):
            way = [cut] + rest[j::k] + [1]
            es += list(zip(way, way[1:]))
    elif kind == "chords":
        es = [(i, i % n + 1) for i in range(1, n + 1)]
        for j in range(3):
            a = rng.randint(j * n // 3 + 1, j * n // 3 + n // 12)
            es.append((a, a + rng.randint(2, n // 8)))
    elif kind in ("twoloops", "eight"):
        half = n // 2
        first = list(range(1, half + 1))
        second = list(range(half + 1, n + 1))
        if kind == "eight":
            second = [half] + second
        for ring in (first, second):
            es += list(zip(ring, ring[1:] + ring[:1]))
        if kind == "twoloops":
            seen = set()
            while len(seen) < m - len(es):
                seen.add((rng.choice(first), rng.choice(second)))
            es += sorted(seen)
    else:
        lo, hi = n // 3, 2 * n // 3
        es = [(i, i + 1) for i in range(lo, hi)] + [(hi, lo)]
        seen = set()
        while len(seen) < m - len(es):
            a, b = sorted(rng.sample(range(1, n + 1), 2))
            if not (lo <= a and b <= hi):
                seen.add((a, b))
        es += sorted(seen)
    name = list(range(1, n + 1))
    rng.shuffle(name)
    es = [(name[u - 1], name[v - 1]) for u, v in es]
    rng.shuffle(es)
    return es


n, m, kind = A[1], A[2], A[3]
if kind in ("fan", "chords", "twoloops", "eight", "inside"):
    es = shaped(n, m, kind)
elif kind == "ring":
    es = {(i, i % n + 1) for i in range(1, n + 1)}
    while len(es) < m:
        a, b = sorted(rng.sample(range(1, n + 1), 2))
        if b - a < 2:
            continue
        es.add((a, b))
    es = sorted(es)
    rng.shuffle(es)
elif kind == "back":
    seen = set()
    while len(seen) < min(m - 1, n * (n - 1) // 2 - 1):
        a, b = sorted(rng.sample(range(1, n + 1), 2))
        seen.add((a, b))
    es = sorted(seen)
    es.append((n, 1))
    rng.shuffle(es)
elif kind == "dag":
    es = list({(min(u, v), max(u, v)) for u, v in edges(n, m)})
    es.sort()
    rng.shuffle(es)
else:
    es = edges(n, m, False, True)
print(n, len(es))
for u, v in es:
    print(u, v)
