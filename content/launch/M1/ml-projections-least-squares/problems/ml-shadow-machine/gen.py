import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, m, k, count, kind = A[0], A[1], A[2], A[3], A[4], A[5]


def apart(rows):
    """Does every column keep a fair part of its length beside the columns before it?"""
    kept = []
    for c in zip(*rows):
        size = sum(v * v for v in c)
        rest = list(c)
        for q in kept:
            f = sum(x * y for x, y in zip(rest, q))
            rest = [x - f * y for x, y in zip(rest, q)]
        left = sum(v * v for v in rest)
        if left <= 0.01 * size or size == 0:
            return False
        kept.append([v / left ** 0.5 for v in rest])
    return True


out = [str(t)]
for _ in range(t):
    full = kind in ("full", "tall")
    w = k if full else rng.randint(1, k)
    h = m if full else w if kind == "square" else rng.randint(w, max(w, m))
    many = count if full else rng.randint(1, count)
    while True:
        if full:
            shared = [rng.uniform(-9, 9) for _ in range(h)]
            a = [[round(s + rng.uniform(-9, 9), 1) for _ in range(w)] for s in shared]
        elif kind == "lean":
            shared = [rng.randint(-9, 9) for _ in range(h)]
            a = [[2 * s + rng.randint(-4, 4) for _ in range(w)] for s in shared]
        else:
            a = [[rng.randint(-5, 5) for _ in range(w)] for _ in range(h)]
        if apart(a):
            break
    pictures = []
    for _ in range(many):
        if kind == "made" and rng.random() < 0.6:
            c = [rng.randint(-1, 1) for _ in range(w)]
            p = [sum(x * y for x, y in zip(r, c)) for r in a]
        elif full:
            p = [round(rng.uniform(-90, 90), 1) for _ in range(h)]
        else:
            p = [rng.randint(-20, 20) for _ in range(h)]
        pictures.append(p)
    out.append("%d %d %d" % (h, w, many))
    out += [" ".join(map(str, r)) for r in a + pictures]
print("\n".join(out))
