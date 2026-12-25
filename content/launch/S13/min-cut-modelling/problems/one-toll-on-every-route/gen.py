import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def perm(n):
    p = list(range(1, n + 1))
    rng.shuffle(p)
    return p


n, m, top, kind = A[1], A[2], A[3], A[4]
place = [0, 1] + [x + 1 for x in perm(n - 2)] + [n] if n > 2 else [0, 1, 2]
roads = []
def put(a, b, c=None):
    if a != b and len(roads) < 3000:
        roads.append((place[a], place[b], rng.randint(1, top) if c is None else c))
if kind == "random":
    while len(roads) < m:
        put(rng.randint(1, n), rng.randint(1, n))
elif kind in ("dag", "back", "ends"):
    core = n if kind != "ends" else max(3, 2 * n // 3)
    names = list(range(1, core)) + [n]
    while len(roads) < m:
        a, b = sorted(rng.sample(range(core), 2))
        if core > 20 and b - a > core // 6:
            b = a + rng.randint(1, core // 6)
        a, b = names[a], names[b]
        if kind == "back" and rng.random() < 0.08 and a != 1 and b != n:
            a, b = b, a
        if kind == "ends" and rng.random() < 0.4 and core < n:
            x = rng.randint(core, n - 1)
            if rng.random() < 0.5:
                put(a, x)
                if rng.random() < 0.5:
                    put(rng.randint(core, n - 1), x)
            else:
                put(x, b)
            continue
        put(a, b)
elif kind == "zigzag":
    # many gadgets 1 -> b -> a -> n: the plain cut would be crossed twice
    for x in range(2, n - 1, 2):
        a, b = x, x + 1
        put(1, b, rng.randint(1, max(1, top // 9)))
        put(a, n, rng.randint(1, max(1, top // 9)))
        put(1, a)
        put(b, n)
        put(b, a)
        if x > 3 and rng.random() < 0.5:
            put(b, a - 2 if rng.random() < 0.5 else b - 2)
    while n > 8 and len(roads) < m:
        a, b = sorted(rng.sample(range(2, n), 2))
        put(a, b, rng.randint(1, max(1, top // 3)))
elif kind == "layers":
    wide = max(1, int((n - 2) ** 0.5))
    rows = [[1]] + [list(range(i, min(n, i + wide))) for i in range(2, n, wide)] + [[n]]
    while len(roads) < m:
        i = rng.randint(0, len(rows) - 2)
        put(rng.choice(rows[i]), rng.choice(rows[i + 1]))
        if len(rows[i]) > 1 and rng.random() < 0.2:
            put(*rng.sample(rows[i], 2))
elif kind == "chain":
    for i in range(1, n):
        put(i, i + 1)
    while len(roads) < m:
        a = rng.randint(2, n - 1)
        put(a, max(2, a - rng.randint(1, 3)))
rng.shuffle(roads)
print(n, len(roads))
for r in roads:
    print(*r)
