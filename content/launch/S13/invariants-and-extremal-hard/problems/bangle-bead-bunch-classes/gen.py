import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

m, c, top, kind = A[1], A[2], A[3], A[4]
small = kind.startswith("s")
k = [rng.randint(1 if kind == "sone" else 2, top) for _ in range(c)]
def runs(r):
    out = []
    for _ in range(r):
        x = rng.randint(1, c)
        if c > 1 and out and rng.random() < 0.8:
            while x == out[-1][0]:
                x = rng.randint(1, c)
        out.append((x, rng.randint(1, top)))
    return out
def grow(w, times):
    w = list(w)
    for _ in range(times):
        i = rng.randint(0, len(w))
        x = rng.randint(1, c)
        a = rng.randint(0, k[x - 1])
        if rng.random() < 0.4 and i < len(w) and w[i][1] > 1:
            y, b = w[i]
            d = rng.randint(1, b - 1)
            w[i:i + 1] = [(y, d), (x, k[x - 1]), (y, b - d)]
        else:
            w[i:i] = [p for p in ((x, a), (x, k[x - 1] - a)) if p[1] > 0]
    return w
def wrap(w, depth):
    w = list(w)
    for _ in range(depth):
        x = rng.randint(1, c)
        if k[x - 1] == 1:
            continue
        a = rng.randint(1, k[x - 1] - 1)
        w = [(x, a)] + w + [(x, k[x - 1] - a)]
    return w
def turn(w):
    s = rng.randint(0, len(w))
    w = w[s:] + w[:s]
    return w[::-1] if rng.random() < 0.5 else w
bangles = []
if kind in ("smix", "sone"):
    size = A[5]
    base = [runs(rng.randint(1, size)) for _ in range(max(1, m // 3))]
    for _ in range(m):
        w = rng.choice(base)
        w = turn(wrap(grow(w, rng.randint(0, 2)), rng.randint(0, 2)))
        if rng.random() < 0.3:
            w = runs(rng.randint(1, size))
        bangles.append(w)
elif kind in ("slie", "flip"):
    # rings that need a flip: the same ring read backwards
    size = A[5]
    for i in range(m):
        if i % 2 == 0:
            w = runs(size)
        else:
            w = bangles[-1][::-1]
        bangles.append(w)
elif kind in ("snest", "nest"):
    size = A[5]
    base = runs(3)
    for i in range(m):
        w = wrap(base if rng.random() < 0.6 else runs(rng.randint(1, 4)), rng.randint(size // 2, size))
        bangles.append(w)
elif kind == "big":
    size = A[5]
    base = [runs(size) for _ in range(max(1, m // 4))]
    for _ in range(m):
        w = turn(rng.choice(base))
        bangles.append(w)
elif kind == "periodic":
    # one colour pattern again and again with one change
    size = A[5]
    for _ in range(m):
        w = [(1 + i % 2, 1) for i in range(size)]
        w[rng.randint(0, size - 1)] = (3, 1)
        bangles.append(w)
print(m, c)
print(*k)
for w in bangles:
    print(len(w), *(v for p in w for v in p))
