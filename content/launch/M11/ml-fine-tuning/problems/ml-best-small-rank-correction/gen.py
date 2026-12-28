import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, p, q, kind = A[0], A[1], A[2], A[3], A[4], A[5]
out = [str(t)]


def show(rows):
    for row in rows:
        out.append(" ".join(map(str, row)))


def times(a, b):
    turned = list(zip(*b))
    return [[sum(u * v for u, v in zip(r, c)) for c in turned] for r in a]


for _ in range(t):
    full = kind.startswith("full")
    nn, pp, qq = (n, p, q) if full else (rng.randint(1, n), rng.randint(1, p), rng.randint(1, q))
    what = kind[4:] if full else kind
    x = [[rng.randint(-9, 9) for _ in range(pp)] for _ in range(nn)]
    if what == "uneven":
        wide = [9 if j % 3 == 0 else 1 for j in range(pp)]
        x = [[rng.randint(-w, w) for w in wide] for _ in range(nn)]
    if what == "depend":
        free = max(1, pp // 2)
        for row in x:
            row[:] = [rng.randint(-2, 2) for _ in range(pp)]
            for j in range(free, pp):
                row[j] = row[j % free] * (1 + j % 3) - (row[(j + 1) % free] if j % 2 else 0)
    if what == "zero":
        x = [[0] * pp for _ in range(nn)]
    w0 = [[rng.randint(-9, 9) for _ in range(qq)] for _ in range(pp)]
    size = [2] * pp
    if what == "uneven":
        size = [1 if j % 3 == 0 else 7 for j in range(pp)]
    goal = [[v + rng.randint(-size[j], size[j]) for v in w0[j]] for j in range(pp)]
    y = times(x, goal)
    noise = 0 if what == "exact" else 30 if full else 6
    y = [[max(-999, min(999, v + rng.randint(-noise, noise))) for v in row] for row in y]
    count = 100 if full else rng.randint(1, 5)
    top = min(100, min(pp, qq) + 2)
    out.append("%d %d %d %d" % (nn, pp, qq, count))
    show(x)
    show(y)
    show(w0)
    show([[rng.randint(0, 100 if rng.random() < 0.1 else top) for _ in range(count)]])
print("\n".join(out))
