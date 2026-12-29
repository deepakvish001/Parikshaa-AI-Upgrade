# Args: seed plans rows. Prints INSERTs: price rows of few prices that overlap, touch, leave holes, run backwards or never end.
import datetime
import random
import sys

seed, plans, n = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
day = datetime.timedelta(days=1)
start = datetime.date(2026, 1, 1)
last, rows = {}, []
for _ in range(n):
    p = f"NET{rng.randint(1, plans):03d}"
    at = last.get(p, start + day * rng.randint(0, 60))
    a = at + day * rng.choice([0, 1, 1, 1, 2, 9, 25, -1, -6, -30])
    b = a + day * rng.choice([0, 1, 14, 30, rng.randint(0, 90)])
    r = rng.random()
    if r < 0.05:
        a, b = b + day, a
    elif r < 0.07:
        b = None
    else:
        last[p] = max(b, at)
    rows.append((p, a, b, rng.choice([499, 499, 499, 549, 599])))
rng.shuffle(rows)
out = [f"({i}, '{p}', '{a}', {'NULL' if b is None else repr(str(b))}, {r})" for i, (p, a, b, r) in enumerate(rows, 1)]
for i in range(0, n, 400):
    print("INSERT INTO price_rows VALUES\n" + ",\n".join(out[i:i + 400]) + ";")
