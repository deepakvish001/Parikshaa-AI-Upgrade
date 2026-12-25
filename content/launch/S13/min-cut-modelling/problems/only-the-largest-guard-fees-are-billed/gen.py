import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, k, topc, topp, kind = A[1], A[2], A[3], A[4], A[5], A[6]
roads = []


def put(u, v, c=None, p=None):
    roads.append((u, v, rng.randint(0, topc) if c is None else c, rng.randint(0, topp) if p is None else p))


if kind == "random":
    while len(roads) < m:
        put(*rng.sample(range(1, n + 1), 2))
elif kind == "forward":
    span = max(2, n // 4)
    while len(roads) < m:
        u = rng.randint(1, n - 1)
        put(u, rng.randint(u + 1, min(n, u + span)))
elif kind == "layers":
    wide = max(2, int((n - 2) ** 0.5))
    rows = [[1]] + [list(range(i, min(n, i + wide))) for i in range(2, n, wide)] + [[n]]
    while len(roads) < m:
        r = rng.randint(0, len(rows) - 2)
        a, b = rng.choice(rows[r]), rng.choice(rows[r + 1])
        put(a, b, None if len(rows[r]) > 1 and len(rows[r + 1]) > 1 else topc, None)
elif kind == "stages":
    # one stage after another: few roads with big fees against many roads with small ones
    for i in range(m):
        u = rng.randint(1, n - 1)
        style = u % 4
        p = [topp, topp // 3, topp // 9, topp // 2][style]
        c = [0, topc // 4, topc // 3, topc // 9][style]
        put(u, u + 1, max(0, c + rng.randint(0, max(1, topc // 8))), max(0, p - rng.randint(0, max(1, topp // 8))))
elif kind == "valleys":
    # stage s closes s roads whose fees fall while the barricades grow
    s = 1
    u = 1
    while u < n and len(roads) + s <= m:
        for _ in range(s):
            put(u, u + 1, topc * (s - 1) // (3 * s) + rng.randint(0, 2), min(topp, topp // s + rng.randint(0, 2)))
        u += 1
        s += 1
    for v in range(u, n):
        put(v, v + 1, topc, topp)
elif kind == "same":
    span = max(2, n // 5)
    while len(roads) < m:
        u = rng.randint(1, n - 1)
        put(u, rng.randint(u + 1, min(n, u + span)), topc, topp)
elif kind == "blocked":
    while len(roads) < m:
        u, v = rng.sample(range(1, n + 1), 2)
        if v <= n // 2 or u > n // 2:
            put(u, v)
elif kind == "wide":
    # many separate routes of two or three roads
    for i in range(m // 3):
        a, b = rng.sample(range(2, n), 2)
        put(1, a)
        put(a, b)
        put(b, n)
rng.shuffle(roads)
print(n, len(roads), k)
for r in roads:
    print(*r)
