import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, depth, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    m = n if kind in ("full", "wide") else rng.randint(1, n)
    size = m
    L = depth if kind in ("full", "wide") else rng.randint(1, depth)
    rows = []
    for _ in range(L):
        for _ in range(30):
            if kind == "full":
                k, s, d = rng.randint(9, 15), 1, rng.randint(1, 4)
                p = d * (k - 1) // 2
            elif kind == "wide":
                k, s, d = rng.randint(5, 15), rng.choice([1, 1, 1, 2]), rng.randint(1, 8)
                p = rng.randint(0, 60)
            elif kind == "left":
                k, s, d, p = rng.randint(2, 4), rng.randint(2, 4), 1, rng.randint(0, 2)
            elif kind == "gaps":
                k, s, d, p = rng.randint(2, 3), rng.randint(1, 2), rng.randint(2, 4), rng.randint(1, 5)
            elif kind == "pads":
                k, s, d, p = rng.randint(1, 3), rng.randint(1, 3), rng.randint(1, 2), rng.randint(2, 6)
            else:
                k, s, d, p = rng.randint(1, 4), rng.randint(1, 3), rng.randint(1, 3), rng.randint(0, 3)
            new = (size + 2 * p - d * (k - 1) - 1) // s + 1
            if size + 2 * p - d * (k - 1) - 1 >= 0:
                break
        else:
            k, s, p, d, new = 1, 1, 0, 1, size
        size = new
        rows.append("%d %d %d %d" % (k, s, p, d))
    if kind in ("full", "wide"):
        cells = [rng.randrange(size) for _ in range(min(60000 // t, 20000))]
        cells[:2] = [0, size - 1]
    else:
        cells = sorted({0, size - 1, rng.randrange(size), rng.randrange(size), min(1, size - 1)})
        rng.shuffle(cells)
    out += ["%d %d %d" % (m, L, len(cells))] + rows + [" ".join(map(str, cells))]
print("\n".join(out))
