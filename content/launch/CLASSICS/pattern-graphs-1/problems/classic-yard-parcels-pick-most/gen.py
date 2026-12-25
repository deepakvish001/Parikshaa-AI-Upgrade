import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, n, kind = A[0], A[1], A[2]
big = 10**9
def values(k):
    out = set()
    while len(out) < k:
        out.add(rng.randint(1, big))
    return list(out)
pts = []
def grid(rows, cols, k):
    got = set()
    while len(got) < k:
        got.add((rng.choice(rows), rng.choice(cols)))
    return list(got)
if kind == "small":
    side = max(2, int(n ** 0.5) + 1 + rng.randrange(n))
    pts = grid(range(1, side + 1), range(1, side + 1), n)
elif kind == "onerow":
    row = rng.randint(1, big)
    pts = [(row, y) for y in values(n)]
elif kind == "onecol":
    col = rng.randint(1, big)
    pts = [(x, col) for x in values(n)]
elif kind == "alone":
    pts = list(zip(values(n), values(n)))
elif kind == "collide":
    v = list(range(1, 2 * n + 1))
    rng.shuffle(v)
    pts = [(v[i], v[(i + 1) % len(v)]) for i in range(0, 2 * n, 2)]
elif kind in ("stairs", "bridge"):
    xs, ys = values(n), values(n)
    for i in range(n):
        pts.append((xs[(i + 1) // 2], ys[i // 2]))
    if kind == "bridge":
        pts = pts[0::2] + pts[1::2]
elif kind == "blocks":
    side = max(n // 3, 2)
    xs, ys = values(side * 4), values(side * 4)
    got = set()
    while len(got) < n:
        g = rng.randrange(side)
        got.add((xs[4 * g + rng.randrange(4)], ys[4 * g + rng.randrange(4)]))
    pts = list(got)
else:
    side = max(2, int(n ** 0.5) + 2)
    pts = grid(values(2 * side), values(2 * side), n)
if kind != "bridge":
    rng.shuffle(pts)
print(n)
for x, y in pts:
    print(x, y)
