import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def perm(n):
    p = list(range(1, n + 1))
    rng.shuffle(p)
    return p


n, m, k, kind = A[1], A[2], A[3], A[4]
def net(n, m, kind):
    name = perm(n)
    if kind in ("asis", "back"):
        name = list(range(1, n + 1))
    E = []
    def add(a, b):
        E.append((name[a], name[b]))
    if kind in ("path", "asis"):
        for i in range(min(n - 1, m)):
            add(i, i + 1)
    elif kind == "back":
        for i in range(min(n - 1, m)):
            add(i + 1, i)
    elif kind == "cycle":
        for i in range(min(n, m)):
            add(i, (i + 1) % n)
    elif kind == "instar":
        for i in range(1, min(n, m + 1)):
            add(i, 0)
    elif kind == "outstar":
        for i in range(1, min(n, m + 1)):
            add(0, i)
    elif kind in ("rings", "pairs", "triples", "bigrings"):
        at, rings = 0, []
        while at < n:
            s = {"rings": rng.randint(1, 6), "pairs": 2, "triples": 3, "bigrings": rng.randint(n // 8 + 1, n // 3 + 1)}[kind]
            rings.append(list(range(at, min(n, at + s))))
            at += s
        for r in rings:
            if len(r) > 1:
                for i in range(len(r)):
                    add(r[i], r[(i + 1) % len(r)])
        for j in range(1, len(rings)):
            p = j - 1 if rng.random() < 0.7 else rng.randrange(j)
            add(rng.choice(rings[p]), rng.choice(rings[j]))
    elif kind == "dag":
        for _ in range(m):
            a, b = rng.randrange(n), rng.randrange(n)
            if a != b:
                add(min(a, b), max(a, b))
    elif kind == "comb":
        half = n // 2
        for i in range(half - 1):
            add(i, i + 1)
        for i in range(half, n):
            add(rng.randrange(half), i)
    elif kind == "backpath":
        for i in range(n - 1):
            add(i, i + 1)
        add(n - 1, 0)
        for _ in range(m):
            a = rng.randrange(n - 3) if n > 3 else 0
            add(a, min(n - 1, a + 2))
    else:
        for _ in range(m):
            add(rng.randrange(n), rng.randrange(n))
    E = [e for e in E if e[0] != e[1]][:m]
    rng.shuffle(E)
    return E
if kind in ("never", "late", "early", "glue", "stitched"):
    name = perm(n)
    E = []
    def add(a, b):
        E.append((name[a], name[b]))
    if kind == "never":
        for _ in range(m):
            a, b = rng.randrange(n), rng.randrange(n)
            if a != b:
                add(min(a, b), max(a, b))
    elif kind == "late":
        for i in range(min(n, m)):
            add(i, (i + 1) % n)
    elif kind == "early":
        for i in range(k):
            add(i, (i + 1) % k)
        while len(E) < m:
            a, b = rng.randrange(n), rng.randrange(n)
            if a != b:
                add(a, b)
    elif kind == "glue":
        s = max(2, k // 3)
        rings = [list(range(a, min(n, a + s))) for a in range(0, n, s)]
        for r in rings:
            if len(r) > 1:
                for i in range(len(r)):
                    add(r[i], r[(i + 1) % len(r)])
        for j in range(len(rings) - 1):
            add(rings[j][0], rings[j + 1][0])
        rest = []
        for j in range(len(rings) - 1):
            rest.append((name[rings[j + 1][-1]], name[rings[j][-1]]))
        rng.shuffle(E)
        rng.shuffle(rest)
        E += rest
    else:
        for i in range(n - 1):
            add(i, i + 1)
        rest = list(range(1, n))
        rng.shuffle(rest)
        for i in rest:
            add(i, i - 1)
    E = [e for e in E if e[0] != e[1]][:m]
else:
    E = net(n, m, kind)
if not E:
    E = [(1, 2)]
print(n, len(E), k)
for u, v in E:
    print(u, v)
