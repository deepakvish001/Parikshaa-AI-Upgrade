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
if kind in ("diamonds", "layers", "bypass", "twins", "lanes"):
    name = perm(n)
    E = []
    def add(a, b):
        E.append((name[a], name[b]))
    if kind == "diamonds":
        at = 0
        while at + 3 < n:
            add(at, at + 1)
            add(at + 1, at + 3)
            add(at, at + 2)
            if rng.random() < 0.6:
                add(at + 2, at + 3)
                at += 3
            else:
                at += 2
                add(at, at + 1)
                at += 1
    elif kind == "layers":
        rows = [list(range(a, min(n, a + 3))) for a in range(0, n, 3)]
        for j in range(len(rows) - 1):
            for a in rows[j]:
                for b in rows[j + 1]:
                    if rng.random() < 0.5 or a % 3 == b % 3:
                        add(a, b)
            if len(rows[j]) > 1 and rng.random() < 0.15:
                add(rows[j][0], rows[j][1])
                add(rows[j][1], rows[j][0])
    elif kind == "bypass":
        main_len = max(2, n * 2 // 3)
        for i in range(main_len - 1):
            add(i, i + 1)
        for x in range(main_len, n):
            a = rng.randrange(max(1, main_len - 2))
            add(a, x)
            if a + 2 < main_len:
                add(x, a + 2)
    elif kind == "twins":
        half = n // 2
        for i in range(half - 1):
            add(i, i + 1)
        for i in range(half, 2 * half - 1):
            add(i, i + 1)
        if n % 2:
            add(n - 1, 0)
            add(n - 1, half)
    else:
        half = n // 2
        ring = max(2, half // 3)
        for i in range(half - 1):
            add(i, i + 1)
        for i in range(half, n - 1):
            add(i, i + 1)
        for a in range(0, half - ring, ring * 2):
            add(a + ring - 1, a)
        add(half // 2, half)
    E = [e for e in E if e[0] != e[1]][:m]
    rng.shuffle(E)
else:
    E = net(n, m, kind)
print(n, len(E))
for u, v in E:
    print(u, v)
