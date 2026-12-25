import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind, R, C, L = A[1], A[2], A[3], A[4]
g = [["."] * C for _ in range(R)]
def near(p, q):
    return abs(p[0] - q[0]) + abs(p[1] - q[1])
if kind in ("random", "walls", "tight"):
    dens = {"random": 0.15, "walls": 0.32, "tight": 0.1}[kind]
    for r in range(R):
        for c in range(C):
            if rng.random() < dens:
                g[r][c] = "#"
elif kind in ("snake", "snakeswap"):
    for r in range(1, R, 2):
        for c in range(C):
            g[r][c] = "#"
        g[r][C - 1 if (r // 2) % 2 == 0 else 0] = "."
elif kind == "pocket":
    R = 3
    g = [["#"] * C for _ in range(R)]
    g[1] = ["."] * C
    g[0][rng.randrange(C)] = "."
elif kind == "comb":
    for c in range(1, C, 2):
        for r in range(1, R):
            g[r][c] = "#"
free = [(r, c) for r in range(R) for c in range(C) if g[r][c] == "."]
while len(free) < 3:
    r, c = rng.randrange(R), rng.randrange(C)
    if g[r][c] == "#":
        g[r][c] = "."
        free.append((r, c))
def pick_pair(first):
    for _ in range(200):
        a = first[rng.randrange(len(first))]
        close = [q for q in free if q != a and near(a, q) <= L]
        if close:
            return a, rng.choice(close)
    return None
if kind in ("snake", "comb"):
    a, b = free[1], free[0]
    u = free[-1]
    v = next(q for q in reversed(free) if q != u and near(u, q) <= L) if any(q != u and near(u, q) <= L for q in free) else free[-2]
elif kind == "snakeswap":
    a, b = free[0], free[1]
    u, v = free[-2], free[-1]
elif kind == "pocket":
    row = [(1, c) for c in range(C)]
    s = rng.randrange(C - 1)
    a, b = row[s], row[s + 1]
    t = rng.randrange(C - 1)
    u, v = row[t + 1], row[t]
elif kind == "open":
    a, b = (0, 0), (0, 1)
    u, v = (R - 1, C - 2), (R - 1, C - 1)
    if rng.random() < 0.5:
        u, v = v, u
else:
    pair = pick_pair(free)
    if pair is None:
        g = [["."] * C for _ in range(R)]
        free = [(r, c) for r in range(R) for c in range(C)]
        pair = pick_pair(free)
    a, b = pair
    goal = pick_pair(free)
    if goal is None:
        goal = (free[0], free[1])
    u, v = goal
    if rng.random() < 0.35:
        u, v = b, a
print(R, C, L)
print(a[0] + 1, a[1] + 1, b[0] + 1, b[1] + 1)
print(u[0] + 1, u[1] + 1, v[0] + 1, v[1] + 1)
for row in g:
    print("".join(row))
