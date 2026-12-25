import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

# Extra modes (the third argument):
# "apart": the paying loop cannot be reached from airport 1; "already-safe": many cashbacks and zero loops, fee 0;
# "round-up": a long loop whose average needs rounding up; "two-loops": a long loop and a short, much worse one.
if A[3] in ("apart", "already-safe", "round-up", "two-loops"):
    n, m, mode = A[1], A[2], A[3]
    ports = list(range(2, n + 1))
    rng.shuffle(ports)
    def loop(part, weights):
        return [(u, part[(i + 1) % len(part)], weights[i]) for i, u in enumerate(part)]
    if mode == "apart":
        near = [1] + ports[:99]
        far = ports[99:]
        fee = rng.randint(2000, 9000)
        rows = loop(far[:5], [-fee] * 5)
        while len(rows) < m:
            rows.append((rng.choice(near), rng.choice(near), rng.randint(0, 10000)))
    elif mode == "already-safe":
        p = [rng.randint(0, 5000) for _ in range(n + 1)]
        rows = []
        while len(rows) < m:
            u, v = rng.randint(1, n), rng.randint(1, n)
            rows.append((u, v, p[u] - p[v] + rng.choice((0, 0, 1, 50))))
    else:
        if mode == "round-up":
            c = rng.randint(100, 5000)
            rows = loop(ports[:150], [-c - 1] + [-c] * 149)
        else:
            rows = loop(ports[:150], [-100] * 150) + loop(ports[150:152], [-rng.randint(4000, 9000)] * 2)
        while len(rows) < m:
            u, v = rng.randint(1, n), rng.randint(1, n)
            rows.append((u, v, 10000))
    rng.shuffle(rows)
    print(n, len(rows))
    for r in rows:
        print(*r)
    sys.exit()

n, m, kind = A[1], A[2], A[3]
rows = []
if kind == "ring":
    for i in range(1, n + 1):
        rows.append((i, i % n + 1, -10000))
    while len(rows) < m:
        rows.append((rng.randint(1, n), rng.randint(1, n), 10000))
elif kind == "small":
    for _ in range(m):
        rows.append((rng.randint(1, n), rng.randint(1, n), rng.randint(-20, 25)))
else:
    p = [rng.randint(0, 3000) for _ in range(n + 1)]
    for _ in range(m):
        u, v = rng.randint(1, n), rng.randint(1, n)
        rows.append((u, v, rng.randint(-300, 3000) + p[u] - p[v]))
rng.shuffle(rows)
print(n, len(rows))
for r in rows:
    print(*r)
