import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, c, kind, T, X, D, V = A[1:8]
rows = []
if kind == "walk":
    # one long walk that can take nearly everything, and some noise
    t, x, d = 1, rng.randint(1, X), 1
    for i in range(n):
        rows.append((t, x, d, rng.randint(max(1, V // 2), V)))
        step = rng.randint(0, max(1, 2 * (T - t) // (n - i)))
        t = min(T, t + step)
        go = rng.randint(-step, step) // rng.choice([1, 2, 9])
        x = min(X, max(1, x + go))
        if rng.random() < 0.5 * D / n:
            d = min(D, d + rng.randint(0, 3))
    for _ in range(n // 10):
        rows[rng.randrange(n)] = (rng.randint(1, T), rng.randint(1, X), rng.randint(1, D), V)
elif kind == "tight":
    # every step is at full speed, to the left or to the right
    t, x, d = 1, max(1, X // 2), 1
    for i in range(n):
        rows.append((t, x, d, rng.randint(1, V)))
        step = rng.randint(1, max(1, T // n))
        if t + step > T:
            t, x, d = 1, rng.randint(1, X), rng.randint(1, D)
            continue
        t += step
        x = x + step if (rng.random() < 0.5 and x + step <= X) or x - step < 1 else x - step
        x = min(X, max(1, x))
        d = min(D, d + (rng.random() < 0.3))
elif kind == "flat":
    rows = [(rng.randint(1, T), rng.randint(1, X), D, rng.randint(1, V)) for _ in range(n)]
elif kind == "same":
    rows = [(T, X, D, V)] * n
elif kind == "stand":
    # all at one metre, one after another, always deeper: everything is taken
    rows = [(1 + i * (T - 1) // n, X, 1 + i * (D - 1) // n, V) for i in range(n)]
elif kind == "rise":
    # later samples are higher up: no two fit together
    rows = [(1 + i * (T - 1) // n, X, max(1, D - i), rng.randint(1, V)) for i in range(n)]
elif kind == "zig":
    # two far places in turn: is the walk worth its cost?
    far = max(1, min(X - 1, T // n))
    for i in range(n):
        rows.append((min(T, 1 + i * far), 1 + far * (i % 2), 1 + i * (D - 1) // n, max(1, min(V, c * far + rng.randint(-2, 3)))))
elif kind == "grid":
    # few different numbers, many ties
    rows = [(rng.randint(1, T), rng.randint(1, X), rng.randint(1, D), rng.randint(1, V)) for _ in range(n // 2 + 1)]
    rows = (rows + [rng.choice(rows)[:3] + (rng.randint(1, V),) for _ in range(n)])[:n]
else:
    rows = [(rng.randint(1, T), rng.randint(1, X), rng.randint(1, D), rng.randint(1, V)) for _ in range(n)]
if kind != "rise":
    rng.shuffle(rows)
print(n, c)
for r in rows:
    print(*r)
