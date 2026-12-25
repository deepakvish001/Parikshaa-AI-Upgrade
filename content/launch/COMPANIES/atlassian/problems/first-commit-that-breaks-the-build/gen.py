import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind, n, m = A[1], A[2], A[3]
rows = []
def pick():
    return rng.randint(1, n)
label = list(range(1, n + 1))
rng.shuffle(label)
half = max(1, n // 2)
if kind == "random":
    rows = [(pick(), pick(), rng.choice([0, 0, 1])) for _ in range(m)]
elif kind == "soft":
    rows = [(pick(), pick(), int(rng.random() < 0.15)) for _ in range(m)]
elif kind == "hard":
    for _ in range(m):
        x, y = pick(), pick()
        if x != y or n == 1:
            rows.append((x, y, 1))
        else:
            rows.append((x, x % n + 1, 1))
elif kind == "never":
    for _ in range(m):
        i, j = sorted((rng.randrange(n), rng.randrange(n)))
        t = int(rng.random() < 0.5) if i != j else 0
        rows.append((label[i], label[j], t))
elif kind == "below":
    ring = label[:half]
    rest = label[half:] or ring
    rows = [(ring[i], ring[(i + 1) % len(ring)], 0) for i in range(len(ring))]
    while len(rows) < m:
        i, j = sorted((rng.randrange(len(rest)), rng.randrange(len(rest))))
        if rng.random() < 0.3:
            rows.append((rng.choice(ring), rest[i], 1))
        elif i < j:
            rows.append((rest[i], rest[j], 1))
        else:
            rows.append((rest[i], rest[i], 0))
    rows = rows[:m]
    rows[rng.randrange(len(rows) // 2, len(rows))] = (pick(), pick(), 1)
elif kind in ("ring", "late", "rev"):
    path = [(label[i], label[i + 1], 0) for i in range(n - 1)]
    if kind == "rev":
        path = [(label[i], label[i + 1], 1) for i in range(n - 2, -1, -1)]
    if kind == "late":
        j = rng.randrange(len(path))
        path[j] = (path[j][0], path[j][1], 1)
    rows = path[:m - 1]
    while len(rows) < m - 1:
        j = rng.randrange(n - 1)
        rows.append((label[j], label[rng.randrange(j + 1, n)], 0))
    rows.append((label[n - 1], label[0], 0))
elif kind == "nobreak":
    rows = [(label[i], label[i + 1], 1) for i in range(n - 2, -1, -1)][:m]
    while len(rows) < m:
        j = rng.randrange(n - 1)
        rows.append((label[j], label[rng.randrange(j + 1, n)], rng.randint(0, 1)))
elif kind == "softring":
    rows = [(label[i], label[(i + 1) % half], 0) for i in range(half)]
    while len(rows) < m - 1:
        i = rng.randrange(n - 1)
        j = rng.randrange(i + 1, n)
        if j >= half:
            rows.append((label[i], label[j], 1))
        else:
            rows.append((label[i], label[j], 0))
    rows = rows[:m - 1]
    a, b = rng.randrange(half), rng.randrange(half)
    rows.append((label[a], label[b], 1))
print(n, len(rows))
for row in rows:
    print(*row)
