import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

# Args: seed n m q shape topcost, or: seed mode (ties|arms|steps|jumps|labels)
if isinstance(A[1], str):
    mode, n, q = A[1], 20000, 20000
    lab = list(range(1, n + 1))
    if mode != "jumps":
        rng.shuffle(lab)
    rows, asks = [], []
    if mode == "ties":  # equal costs everywhere, the road numbers decide the plan
        rows = [(rng.randint(max(0, i - 4), i - 1), i, 7) for i in range(1, n)]
        rng.shuffle(rows)
        while len(rows) < 30000:
            u, v = rng.sample(range(n), 2)
            rows.append((u, v, 7))
        rows = [(lab[u], lab[v], c) for u, v, c in rows]
        rng.shuffle(rows[20000:])
        asks = [tuple(rng.sample(lab, 2)) for _ in range(q)]
    elif mode == "arms":  # two long arms, the maximum appears on both
        h = n // 2
        a = [0] + list(range(1, h))
        b = [0] + list(range(h, n))
        for arm in (a, b):
            rows += [(lab[x], lab[y], 500 if rng.random() < 0.3 else rng.randint(1, 499))
                     for x, y in zip(arm, arm[1:])]
        rng.shuffle(rows)
        asks = [(lab[rng.choice(a[h // 2:])], lab[rng.choice(b[h // 2:])]) for _ in range(q)]
    elif mode == "steps":  # costs rise along a line, so the count must start again
        rows = [(lab[i], lab[i + 1], 1 + i // 37) for i in range(n - 1)]
        rng.shuffle(rows)
        asks = [tuple(rng.sample(lab, 2)) for _ in range(q)]
    elif mode == "jumps":  # one line, route lengths at and around powers of two
        rows = [(i + 1, i + 2, 4) for i in range(n - 1)]
        for k in range(q):
            step = max(0, min(n - 1, (1 << rng.randrange(15)) + rng.randint(-1, 1)))
            if k % 5 == 0:
                step = n - 1 - rng.randrange(50)
            s = 1 + rng.randrange(n - step)
            asks.append((s, s + step) if k % 2 else (s + step, s))
    else:  # labels: a deep random tree with shuffled numbers and few costs
        rows = [(lab[rng.randint(max(0, i - 3), i - 1)], lab[i], rng.randint(1, 3)) for i in range(1, n)]
        rng.shuffle(rows)
        asks = [(x, x) if rng.random() < 0.05 else tuple(rng.sample(lab, 2)) for x in rng.choices(lab, k=q)]
    print(n, len(rows), len(asks))
    for row in rows:
        print(*row)
    for row in asks:
        print(*row)
    sys.exit()

n, m, q, shape, top = A[1], A[2], A[3], A[4], A[5]
print(n, m, q)
if shape == "path":
    base = [(i, i + 1) for i in range(1, n)]
else:
    base = [(rng.randint(1, i - 1), i) for i in range(2, n + 1)]
rows = [(u, v, rng.randint(1, top)) for u, v in base]
while len(rows) < m:
    u, v = rng.sample(range(1, n + 1), 2)
    rows.append((u, v, top if shape == "path" else rng.randint(1, top)))
rng.shuffle(rows)
for row in rows:
    print(*row)
for _ in range(q):
    if shape == "path":
        print(rng.randint(1, max(1, n // 20)), n - rng.randint(0, n // 20))
    else:
        print(rng.randint(1, n), rng.randint(1, n))
