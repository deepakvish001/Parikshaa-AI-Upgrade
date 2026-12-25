import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, n, m, kind = A[0], A[1], A[2], A[3]
if n == 1:
    m = 0
big = n > 100
q = 20000 if big else rng.randint(1, 6)
m = min(m, 20000)
if kind == 'full':
    m = n - 1
top = 10000 if big else 5
drivers = [rng.randint(0, top) for _ in range(n)]
if kind == 'zeros':
    drivers = [x if rng.random() < 0.3 else 0 for x in drivers]
roads = []
for i in range(m):
    if kind in ('path', 'full') and i < n - 1:
        a, b = i + 1, i + 2
    elif kind == 'star' and i < n - 1:
        a, b = 1, i + 2
    elif kind == 'dup' and roads and rng.random() < 0.6:
        a, b = rng.choice(roads)
    else:
        a, b = rng.sample(range(1, n + 1), 2)
    roads.append((a, b))
d = rng.randint(0, m)
if kind == 'never':
    d = 0
if kind in ('all', 'full', 'late'):
    d = m
closed = rng.sample(range(1, m + 1), d)
if kind == 'full':
    closed = list(range(1, m + 1))
    if seed % 2 == 0:
        closed.reverse()
if kind == 'late':
    closed = list(range(m, 0, -1))
print(n, m, d, q)
print(*drivers)
for a, b in roads:
    print(a, b)
if d:
    print(*closed)
s = sum(drivers)
for _ in range(q):
    u = rng.randint(1, n)
    if kind in ('full', 'late'):
        k = max(1, s - rng.randint(0, 3))
    else:
        k = rng.choice([1, max(1, s), max(1, s + 1), rng.randint(1, max(1, s)), rng.randint(1, max(1, s // 4 + 1)), max(1, drivers[u - 1])])
    print(u, k)
