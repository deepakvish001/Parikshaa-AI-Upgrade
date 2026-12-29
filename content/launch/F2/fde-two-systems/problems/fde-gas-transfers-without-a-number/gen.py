# Args: seed n days. Some references are lost on a side; common prices give doubt, odd amounts give single matches.
import datetime
import random
import sys

seed, n, days = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
left, right = [], []
for i in range(n):
    day = datetime.date(2026, 1, 1) + datetime.timedelta(days=rng.randint(0, days))
    paise = rng.choice([90300, 185000]) if rng.random() < 0.35 else rng.randint(400, 1900) * 100
    ref = f"P{20000 + i}"
    refs = [ref, ref]
    roll = rng.random()
    if roll < 0.25:
        refs[0] = rng.choice(["", None])
    elif roll < 0.5:
        refs[1] = rng.choice(["", None, "X" + ref])
    elif roll < 0.6:
        refs = [rng.choice(["", None]), rng.choice(["", None])]
    if rng.random() < 0.94:
        left.append((day, refs[0], paise))
    if rng.random() < 0.94:
        late = day + datetime.timedelta(days=rng.choice([-1, 0, 0, 1, 1, 2, 3, 3, 4]))
        right.append((late, refs[1], paise + (100 if rng.random() < 0.05 else 0)))
rng.shuffle(right)
for table, rows in (("receipt", left), ("bank_credit", right)):
    rows = [f"({k + 1}, '{day}', " + ("NULL" if r is None else f"'{r}'") + f", {p})" for k, (day, r, p) in enumerate(rows)]
    for i in range(0, len(rows), 400):
        print(f"INSERT INTO {table} VALUES\n" + ",\n".join(rows[i:i + 400]) + ";")
