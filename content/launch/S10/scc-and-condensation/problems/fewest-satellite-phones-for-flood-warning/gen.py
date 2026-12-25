import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def perm(n):
    p = list(range(1, n + 1))
    rng.shuffle(p)
    return p


n, m, kind = A[1], A[2], A[3]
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
dear = kind in ("path", "asis", "instar", "pairs", "comb") and n > 1000
cost = [rng.randint(999000, 1000000) if dear else rng.randint(1, rng.choice((4, 9, 1000000))) for _ in range(n)]
if n > 1000 and A[0] % 2 == 0:
    E = net(n, m, kind)
    radio = [1 if rng.random() < 0.02 else 0 for _ in range(n)]
elif dear:
    E = net(n, m, kind)
    radio = [0] * n
else:
    E = net(n, m, kind)
    p = rng.choice((0, 0.1, 0.25, 0.5))
    radio = [1 if rng.random() < p else 0 for _ in range(n)]
print(n, len(E))
print(*cost)
print(*radio)
for u, v in E:
    print(u, v)
