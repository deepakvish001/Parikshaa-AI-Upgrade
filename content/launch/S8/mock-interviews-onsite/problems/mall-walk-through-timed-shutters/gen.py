import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

# Args: seed n m kind. kind 0: random; 1: a long chain with extra lanes; 2: a long chain
# listed from the far end; 3: many parallel lanes into a crossing with many lanes out;
# 4: every arrival is exactly when the next shutter closes; 5: a chain with the ends of
# each lane written in either order; 6: the direct lane is found first but is far slower;
# 7: the route with little walking waits a long time.
n, m, kind = A[1], A[2], A[3]
rows = []
if kind == 0:
    for _ in range(m):
        x, y = rng.sample(range(1, n + 1), 2)
        rows.append((x, y, rng.randint(1, 9), rng.randint(1, 4), rng.randint(0, 6)))
elif kind == 1:
    for v in range(2, n + 1):
        rows.append((v - 1, v, rng.randint(1, 10**6), rng.randint(1, 10**4), rng.randint(0, 10**4)))
    while len(rows) < m:
        x = rng.randint(1, n - 30)
        rows.append((x, x + rng.randint(2, 20), rng.randint(10**5, 10**6), rng.randint(1, 100), rng.randint(0, 10**4)))
    rng.shuffle(rows)
elif kind == 2:
    for v in range(n, 1, -1):
        rows.append((v - 1, v, 10**6, 10**4, 10**4))
elif kind == 3:
    half = m // 2
    for i in range(half):
        rows.append((1, 2, half - i, 10**4, 0))
    for v in range(3, 3 + m - half):
        rows.append((2, min(v, n), rng.randint(1, 10**6), 10**4, 0))
elif kind == 4:
    t = 0
    for v in range(2, n + 1):
        cycle = rng.randint(2, 10**4)
        while t and not t % cycle:
            cycle = rng.randint(2, 10**4)
        p = t % cycle or 1
        w, c = rng.randint(1, 1000), cycle - p
        rows.append((v - 1, v, w, p, c))
        r = t % (p + c)
        t = (t if r < p else t + p + c - r) + w
elif kind == 5:
    for v in range(2, n + 1):
        x, y = (v, v - 1) if rng.random() < 0.5 else (v - 1, v)
        rows.append((x, y, rng.randint(1, 9), rng.randint(1, 9), rng.randint(0, 9)))
    rng.shuffle(rows)
elif kind == 6:
    rows.append((1, n, 10**6, 10**4, 0))
    for v in range(2, n + 1):
        rows.append((v - 1, v, 1, 10**4, 10**4))
else:
    rows = [(1, 2, 1, 1, 0), (2, n, 1, 1, 10**4)]
    chain = [1] + list(range(3, n)) + [n]
    for x, y in zip(chain, chain[1:]):
        rows.append((x, y, 1, 10**4, 0))
print(n, len(rows))
for r in rows:
    print(*r)
