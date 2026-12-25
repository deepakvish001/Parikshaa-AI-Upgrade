import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def perm(n):
    p = list(range(1, n + 1))
    rng.shuffle(p)
    return p


# kind: the shape; first: is the forest opened before the other tracks?; far: which pairs are asked
n, m, q, kind, first, far = A[1], A[2], A[3], A[4], A[5], A[6]
seen, forest, more = set(), [], []


def add(a, b, to):
    k = (min(a, b), max(a, b))
    if a != b and k not in seen:
        seen.add(k)
        to.append((a, b))


if kind in ("line", "nest", "steps", "ring"):
    for i in range(2, n + 1):
        add(i - 1, i, forest)
elif kind in ("rings", "hub", "chain"):
    used = 1
    while used < n:
        a = 1 if kind == "hub" else used if kind == "chain" else rng.randint(1, used)
        k = min(n - used, rng.randint(1, 5))
        prev = a
        for x in range(used + 1, used + k + 1):
            add(prev, x, forest)
            prev = x
        if k > 1:
            add(prev, a, more)
        used += k
else:
    for i in range(2, n + 1):
        lo, hi = (1, 1) if kind == "star" else (max(1, i - 4), i - 1) if kind == "deep" else (1, i - 1)
        add(i, rng.randint(lo, hi), forest)
if kind == "ring":
    add(n, 1, more)
turn = 0
while len(forest) + len(more) < m and turn < 20 * m:
    turn += 1
    if kind == "nest":  # loops around the middle, from the smallest to the largest
        half = n // 2
        add(max(1, half - turn), min(n, half + turn + rng.randint(0, 1)), more)
    elif kind == "steps":  # short loops along the line, which share one track or one station
        a = 1 + (2 * turn) % max(1, n - 2)
        add(a, min(n, a + rng.randint(2, 3)), more)
    elif kind in ("rings", "hub", "chain", "deep"):
        a = rng.randint(1, n)
        add(a, min(n, a + rng.randint(1, 6)), more)
    else:
        add(rng.randint(1, n), rng.randint(1, n), more)
if first == "loose":  # some tracks never open, so the metro can stay in parts
    forest = [t for t in forest if rng.random() < 0.85]
if first == "forest":
    if kind != "nest":
        rng.shuffle(more)
    rng.shuffle(forest)
    tracks = forest + more
else:
    tracks = forest + more
    rng.shuffle(tracks)
tracks = tracks or [(1, 2)]
p = [0] + perm(n)
asks = []
while len(asks) < q:
    if far == "track":
        a, b = rng.choice(tracks)
    else:
        a = rng.randint(1, n)
        b = rng.randint(1, n) if far == "any" else rng.randint(max(1, a - 6), min(n, a + 6))
    if a != b:
        asks.append((a, b))
print(n, len(tracks), q)
for a, b in tracks + asks:
    if rng.random() < 0.5:
        a, b = b, a
    print(p[a], p[b])
