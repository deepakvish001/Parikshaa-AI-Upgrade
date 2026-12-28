import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, c, kind = A[0], A[1], A[2], A[3], A[4]


def score(top):
    return "%.2f" % (rng.randint(-4 * top, 4 * top) / 4)


out = [str(t)]
for _ in range(t):
    big = kind in ("full", "tempt", "late")
    m = n if big else rng.randint(1, n)
    C = c if big else rng.randint(1, c)
    K = 2 * C + 1
    top = {"tie": 0, "mix": 6}.get(kind, 100)
    road = []
    for i in range(m):
        go = [0] + [2 * x - 1 for x in range(1, C + 1)]
        if road and road[-1] > 0:
            go += [road[-1] + road[-1] % 2] * 3
        road.append(rng.choice(go))
    share = {"free": 0.0, "wild": 0.5}.get(kind, 0.3)
    locked = [-1] * m
    for i in range(m):
        if rng.random() < share:
            locked[i] = rng.randrange(K) if kind == "wild" else road[i]
    if kind == "late":
        locked[m - 2], locked[m - 1] = 0, 2
    out += ["%d %d" % (m, C), " ".join(map(str, locked))]
    for a in range(K):
        out.append(" ".join(rng.choice(["0.00", "1.00"]) if kind == "tie" else score(top) for _ in range(K)))
    for i in range(m):
        row = [rng.choice(["0.00", "1.00"]) if kind == "tie" else score(top) for _ in range(K)]
        if kind == "tempt" and rng.random() < 0.7:
            row = ["-%d.00" % rng.randint(60, 100)] * K
            row[2 * rng.randint(1, C)] = "100.00"
        out.append(" ".join(row))
print("\n".join(out))
