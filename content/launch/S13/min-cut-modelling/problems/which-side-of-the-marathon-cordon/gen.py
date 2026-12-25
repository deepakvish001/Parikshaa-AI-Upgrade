import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def perm(n):
    p = list(range(1, n + 1))
    rng.shuffle(p)
    return p


n, m, q, top, kind = A[1], A[2], A[3], A[4], A[5]
place = [0, 1] + [x + 1 for x in perm(n - 2)] + [n] if n > 2 else [0, 1, 2]
roads = []
def put(a, b, c=None):
    if a != b and len(roads) < 4000:
        roads.append((place[a], place[b], rng.randint(1, top) if c is None else c))
if kind == "random":
    while len(roads) < m:
        put(rng.randint(1, n), rng.randint(1, n))
elif kind == "chain":
    # equal costs: a cheapest split may be made at any road
    for i in range(1, n):
        put(i, i + 1, top)
    while len(roads) < m:
        a, b = sorted(rng.sample(range(1, n + 1), 2))
        put(b, a)
elif kind == "chains":
    lanes = max(2, int(n ** 0.5) // 2)
    rows = [list(range(2 + j, n, lanes)) for j in range(lanes)]
    for j, row in enumerate(rows):
        c = rng.randint(1, top)
        for a, b in zip([1] + row, row + [n]):
            put(a, b, c)
    while len(roads) < m:
        a, b = rng.sample(range(1, n + 1), 2)
        put(max(a, b), min(a, b))
        if rng.random() < 0.3:
            put(a, b)
elif kind == "layers":
    wide = max(1, int((n - 2) ** 0.5))
    rows = [[1]] + [list(range(i, min(n, i + wide))) for i in range(2, n, wide)] + [[n]]
    while len(roads) < m:
        i = rng.randint(0, len(rows) - 2)
        put(rng.choice(rows[i]), rng.choice(rows[i + 1]))
elif kind == "star":
    # every junction is on its own path of two equal roads
    for x in range(2, n):
        c = rng.randint(1, top)
        put(1, x, c)
        put(x, n, c)
    while len(roads) < m:
        a, b = sorted(rng.sample(range(2, n), 2))
        put(a, b)
elif kind == "cutoff":
    half = n // 2
    while len(roads) < m:
        a, b = rng.sample(range(1, half + 1), 2) if rng.random() < 0.5 else rng.sample(range(half + 1, n + 1), 2)
        put(a, b)
rng.shuffle(roads)
asked = []
if q == 0:
    asked = [(u, v) for u in range(1, n + 1) for v in range(1, n + 1)]
while len(asked) < q:
    asked.append((rng.randint(1, n), rng.randint(1, n)))
print(n, len(roads), len(asked))
for r in roads:
    print(*r)
for a in asked:
    print(*a)
