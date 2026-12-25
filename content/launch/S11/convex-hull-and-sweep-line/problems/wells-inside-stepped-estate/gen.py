import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
B = 10**9


def cells_polygon(cells_wanted):
    cells = {(0, 0)}
    path = None

    def boundary(cs):
        nxt = {}
        total = 0
        for (i, j) in cs:
            for a, b, nb in (((i, j), (i + 1, j), (i, j - 1)), ((i + 1, j), (i + 1, j + 1), (i + 1, j)), ((i + 1, j + 1), (i, j + 1), (i, j + 1)), ((i, j + 1), (i, j), (i - 1, j))):
                if nb not in cs:
                    if a in nxt:
                        return None
                    nxt[a] = b
                    total += 1
        start = next(iter(nxt))
        out = [start]
        while nxt[out[-1]] != start:
            out.append(nxt[out[-1]])
        return out if len(out) == total else None

    path = boundary(cells)
    tries = 0
    while len(cells) < cells_wanted and tries < 500:
        tries += 1
        i, j = rng.choice(sorted(cells))
        di, dj = rng.choice([(1, 0), (-1, 0), (0, 1), (0, -1)])
        c = (i + di, j + dj)
        if c in cells:
            continue
        got = boundary(cells | {c})
        if got:
            cells.add(c)
            path = got
    m = len(path)
    return [path[k] for k in range(m) if not (path[k - 1][0] == path[k][0] == path[(k + 1) % m][0] or path[k - 1][1] == path[k][1] == path[(k + 1) % m][1])]


def columns(m, step, low, high, comb):
    xs = [-step * m // 2 + step * i for i in range(m + 1)]
    lo, hi = [], []
    for i in range(m):
        if comb:
            a = low + 1000 * (i % 2) + rng.randrange(1000)
            b = high - rng.randrange(1000) if i % 2 == 0 else low + 2000 + rng.randrange(1000)
        else:
            while True:
                a, b = rng.randint(low, high), rng.randint(low, high)
                if a > b:
                    a, b = b, a
                if a < b and (not lo or (a < hi[-1] and lo[-1] < b and a != lo[-1] and b != hi[-1])):
                    break
        lo.append(a)
        hi.append(b)
    pts = []
    for i in range(m):
        pts += [(xs[i], lo[i]), (xs[i + 1], lo[i])]
    for i in range(m - 1, -1, -1):
        pts += [(xs[i + 1], hi[i]), (xs[i], hi[i])]
    return pts


if kind in ("blob", "bigcells", "stretched"):
    poly = cells_polygon(rng.randint(1, n))
    if kind == "bigcells":
        poly = [(x * 2 * 10**7 - 3, y * 2 * 10**7 + 5) for x, y in poly]
    else:
        poly = [(x * 2, y * 2) for x, y in poly]
elif kind == "cols":
    poly = columns(max(1, n // 6), 2, -6, 6, False)
elif kind == "bigcols":
    poly = columns(n // 4, 4 * B // n, -B, B, False)
elif kind == "comb":
    poly = columns(n // 4, 4 * B // n, -B, B, True)
elif kind == "flatcomb":
    poly = [(y, x) for x, y in columns(n // 4, 4 * B // n, -B, B, True)]
if rng.random() < 0.5:
    poly = [(y, x) for x, y in poly]
if rng.random() < 0.5:
    poly = poly[::-1]
s = rng.randrange(len(poly))
poly = poly[s:] + poly[:s]
m = len(poly)
xl, xh = min(p[0] for p in poly), max(p[0] for p in poly)
yl, yh = min(p[1] for p in poly), max(p[1] for p in poly)
wells = []
for _ in range(q):
    t = rng.randrange(6)
    i = rng.randrange(m)
    a, b = poly[i - 1], poly[i]
    if t == 0:
        wells.append(b)
    elif t == 1:
        wells.append(((a[0] + b[0]) // 2, (a[1] + b[1]) // 2))
    elif t == 2:
        wells.append((b[0], rng.randint(yl, yh)))
    elif t == 3:
        wells.append((rng.randint(xl, xh), b[1]))
    elif t == 4:
        wells.append(((a[0] + b[0]) // 2 + rng.choice([-1, 1]), (a[1] + b[1]) // 2 + rng.choice([-1, 1])))
    else:
        wells.append((rng.randint(xl, xh), rng.randint(yl, yh)))
print(m, q)
for p in poly:
    print(*p)
for x, y in wells:
    print(max(-B, min(B, x)), max(-B, min(B, y)))
