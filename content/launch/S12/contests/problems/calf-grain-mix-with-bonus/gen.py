import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind, n, q = A[1], A[2], A[3]
X, Y, S = 10**5, 10**6, 10**5
days = []
if kind == "tiny":
    n = rng.randint(1, n)
    g = [(rng.randint(0, 8), rng.randint(0, 9)) for _ in range(n)]
    for _ in range(q):
        l, r = sorted((rng.randint(0, 9), rng.randint(0, 9)))
        days.append((l, r, rng.randint(-4, 4)))
elif kind == "narrow":
    g = [(rng.choice([2, 5, 9]), rng.randint(0, 30)) for _ in range(n)]
    for _ in range(q):
        l = rng.randint(0, 10)
        days.append((l, l + rng.choice([0, 0, 1, 2]), rng.randint(-6, 6)))
elif kind == "line":
    step = rng.randint(1, 3)
    g = [(x, 5 + step * x) for x in (rng.randint(0, 10) for _ in range(n))]
    for _ in range(q):
        l, r = sorted((rng.randint(0, 10), rng.randint(0, 10)))
        days.append((l, r, step + rng.choice([-1, 0, 0, 1])))
elif kind == "random":
    g = [(rng.randint(0, X), rng.randint(0, Y)) for _ in range(n)]
    for _ in range(q):
        l, r = sorted((rng.randint(0, X), rng.randint(0, X)))
        days.append((l, r, rng.randint(-60, 60)))
elif kind == "bowl":
    xs = rng.sample(range(X + 1), min(n, 4000))
    g = [(x, (x - 50000) ** 2 // 2600) for x in xs]
    while len(g) < n:
        x = rng.randint(0, X)
        g.append((x, min(Y, (x - 50000) ** 2 // 2600 + rng.randint(0, 100))))
    for i in range(q):
        if i % 3 == 0:
            l = rng.randint(0, X)
            days.append((l, min(X, l + rng.randint(0, 40)), rng.randint(-38, 38)))
        else:
            days.append((0, X, rng.randint(20, 38) if i % 3 == 1 else rng.randint(-38, 38)))
elif kind == "chain":
    y = 10**6
    g = [(0, y)]
    for x, slope in enumerate(range(-1400, 1401), 1):
        y += slope
        g.append((x, y))
    while len(g) < n:
        a, b = g[rng.randrange(2802)]
        g.append((a, min(Y, b + rng.randint(0, 5))))
    g = g[:n]
    for i in range(q):
        days.append((0, X, rng.randint(900, 1400) if i % 4 else rng.randint(-1400, 1400)))
elif kind == "huge":
    g = [(0, rng.randint(0, 5)), (X, Y), (X, rng.randint(0, 5))]
    while len(g) < n:
        g.append((rng.randint(0, X), rng.randint(Y - 5, Y)))
    g = g[:n]
    for _ in range(q):
        l = rng.randint(X - 100, X)
        days.append((rng.choice([0, l]), X, rng.choice([S, -S, S - 1, rng.randint(-S, S)])))
else:
    g = [(rng.randint(40000, 40050), rng.randint(0, Y)) for _ in range(n)]
    for _ in range(q):
        l = rng.randint(39990, 40060)
        days.append((l, l + rng.randint(0, 3), rng.randint(-S, S)))
rng.shuffle(g)
print(len(g), len(days))
for row in g:
    print(*row)
for row in days:
    print(*row)
