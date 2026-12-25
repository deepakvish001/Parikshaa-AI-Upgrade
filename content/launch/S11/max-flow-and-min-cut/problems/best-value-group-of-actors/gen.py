import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
rows = []
if kind in ('random', 'ties', 'empty', 'twins', 'dense', 'fees'):
    n = rng.randint(1, 8) if kind == 'random' else rng.randint(4, 9)
    fee = [rng.randint(1, 6) for _ in range(n)]
    m = 0 if n < 2 or kind == 'empty' else rng.randint(1, 2 * n)
    top = 5
    if kind == 'ties':
        fee = [1] * n
        top = 1
    if kind == 'dense':
        m = 3 * n
    if kind == 'fees':
        fee = [rng.choice([1, 20]) for _ in range(n)]
    for _ in range(m):
        u, v = rng.sample(range(1, n + 1), 2)
        rows.append((u, v, rng.randint(1, top)))
    if kind == 'twins':
        n = 7
        k, f = rng.randint(1, 4), rng.randint(1, 4)
        fee = [f] * 6 + [rng.randint(1, 9)]
        rows = [(a, b, k) for t in ((1, 2, 3), (4, 5, 6)) for a, b in ((t[0], t[1]), (t[1], t[2]), (t[0], t[2]))]
        rows.append((7, rng.randint(1, 6), rng.randint(1, 3)))
else:
    n = 100
    fee = [rng.randint(1, 1000) for _ in range(n)]
    pairs = [(a, b) for a in range(1, n + 1) for b in range(a + 1, n + 1)]
    for u, v in rng.sample(pairs, 1000):
        rows.append((u, v, rng.randint(1, 1000)))
    if kind == 'all':
        fee = [1000] * n
        rows = [(u, v, 1000) for u, v, w in rows]
    if kind == 'core':
        group = rng.sample(range(1, n + 1), 30)
        for v in group:
            fee[v - 1] = rng.randint(1, 30)
        rows = rows[:600] + [(*rng.sample(group, 2), rng.randint(500, 1000)) for _ in range(400)]
    if kind == 'ladder':
        order = list(range(1, n + 1))
        rng.shuffle(order)
        rows = []
        for i, v in enumerate(order):
            fee[v - 1] = 5 * i + rng.randint(1, 9)
        for i in range(1, n):
            for j in rng.sample(range(i), min(i, 10)):
                rows.append((order[i], order[j], rng.randint(900, 1000)))
        rows = rows[:1000]
    if kind == 'hub':
        fee = [rng.randint(600, 1000) for _ in range(n)]
        rows = [(rng.randint(1, 3), rng.randint(4, n), rng.randint(700, 1000)) for _ in range(1000)]
    if kind == 'cheap':
        for v in rng.sample(range(n), 40):
            fee[v] = 1
print(n, len(rows))
print(*fee)
for row in rows:
    print(*row)
