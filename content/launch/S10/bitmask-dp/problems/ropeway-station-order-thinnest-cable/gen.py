import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def perm(n):
    p = list(range(1, n + 1))
    rng.shuffle(p)
    return p


n, m, kind = A[1], A[2], A[3]
label = perm(n)


def text(villages):
    s = ["0"] * n
    for v in villages:
        s[label[v] - 1] = "1"
    return "".join(s)


groups = []
for _ in range(m):
    c = rng.randint(1, 9)
    if kind == "pairs":
        vs = rng.sample(range(n), min(n, 2))
    elif kind == "triples":
        vs = rng.sample(range(n), min(n, 3))
    elif kind == "wide":
        vs = rng.sample(range(n), rng.randint(max(1, n - 2), n))
    elif kind == "path":
        i = rng.randrange(n)
        vs = [i, min(n - 1, i + 1)]
    elif kind == "ring":
        i = rng.randrange(n)
        vs = [i, (i + 1) % n]
        c = 10**4
    elif kind == "clusters":
        half = max(1, n // 2)
        side = range(half) if rng.random() < 0.5 or half == n else range(half, n)
        vs = rng.sample(side, rng.randint(1, min(4, len(side))))
        if rng.random() < 0.05:
            vs = rng.sample(range(n), min(n, 2))
    elif kind == "star":
        vs = [0, rng.randrange(n)]
        c = rng.randint(1, 10**4)
    elif kind == "heavy":
        vs = rng.sample(range(n), rng.randint(1, n))
        c = 10**4
    else:
        vs = rng.sample(range(n), rng.randint(1, n))
        c = rng.randint(1, 10**4) if kind == "big" else c
    groups.append((text(vs), c))
print(n, len(groups))
for s, c in groups:
    print(s, c)
