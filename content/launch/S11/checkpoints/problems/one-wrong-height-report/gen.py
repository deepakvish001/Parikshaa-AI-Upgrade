import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, kind = A[1], A[2], A[3]
top = 1000 if n <= 100 else 10
h = [rng.randint(-top, top) for _ in range(n)]
pairs = []
if kind == "cycle":
    pairs = [(i, (i + 1) % n) for i in range(n)]
elif kind in ("chords", "chain", "flip", "nest"):
    pairs = [(i, i + 1) for i in range(n - 1)]
else:
    for i in range(1, n):
        if kind != "parts" or rng.random() < 0.7:
            pairs.append((rng.randrange(i), i))
pairs = pairs[:m]
tree = len(pairs)
if kind == "chords" or kind == "flip":
    mid = n // 2
    while len(pairs) < m:
        pairs.append((rng.randrange(mid), rng.randrange(mid, n)))
elif kind == "nest":
    k = 0
    while len(pairs) < m:
        pairs.append((k % (n // 2), n - 1 - k % (n // 2)))
        k += 1
elif kind != "cycle" and kind != "chain":
    while len(pairs) < m:
        x = rng.randrange(n)
        y = rng.randrange(n)
        if kind == "parallel" and rng.random() < 0.6:
            x, y = rng.choice(pairs) if pairs else (x, y)
        pairs.append((x, y))
if kind == "cycle":
    h = [(i % 2) * 10**6 for i in range(n)]
    pairs = pairs[:m]
if kind == "chain":
    h = [min(i, n) * 10**6 for i in range(n)]
    pairs = pairs + [(0, n - 1)] * (m - len(pairs))
    h = [i * (10**6 // max(1, n)) for i in range(n)]
rep = [[x, y, h[y] - h[x]] for x, y in pairs]
def spoil(j, by):
    value = rep[j][2] + by
    if abs(value) > 10**6:
        value = rep[j][2] - by
    rep[j][2] = max(-10**6, min(10**6, value))
def one():
    return rng.choice((-2, -1, 1, 2))
mode = A[4] if len(A) > 4 else "one"
if mode == "one":
    spoil(rng.randrange(len(rep)), one())
elif mode == "two":
    for j in rng.sample(range(len(rep)), min(2, len(rep))):
        spoil(j, one())
elif mode == "many":
    for j in range(len(rep)):
        if rng.random() < 0.3:
            spoil(j, one())
elif mode in ("same", "mixed", "opposite") and len(rep) > tree:
    extra = rng.sample(range(tree, len(rep)), min(len(rep) - tree, rng.choice((2, 3, 5))))
    for at, j in enumerate(extra):
        by = 7 if mode != "mixed" or at == 0 else 9
        if mode == "opposite":
            by = 7 if at % 2 == 0 else -7
        spoil(j, by)
elif mode == "allx" and len(rep) > tree:
    for j in range(tree, len(rep)):
        spoil(j, 7)
names = list(range(n))
rng.shuffle(names)
rows = []
for x, y, d in rep:
    if rng.random() < 0.5:
        x, y, d = y, x, -d
    rows.append((names[x] + 1, names[y] + 1, d))
rng.shuffle(rows)
print(n, len(rows))
for row in rows:
    print(*row)
