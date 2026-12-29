# Args: seed plans entries bills. Prints INSERTs: prices typed early and late, corrections, withdrawals, equal seconds, and bills.
import datetime
import random
import sys

seed, plans, n, m = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
day = datetime.timedelta(days=1)
first = datetime.date(2027, 1, 1)
rows, seen = [], {}
for _ in range(n):
    p = f"NET{rng.randint(1, plans):03d}"
    if seen.get(p) and rng.random() < 0.5:
        valid, at = rng.choice(seen[p])
        at += datetime.timedelta(seconds=rng.choice([0, 1, 86400 * rng.randint(1, 60)]))
        rupees = rng.choice([None, None, 499, 549, 599])
    else:
        valid = first + day * rng.randint(0, 330)
        at = datetime.datetime.combine(valid, datetime.time(10)) + day * rng.randint(-40, 40)
        rupees = rng.choice([499, 549, 599])
    seen.setdefault(p, []).append((valid, at))
    rows.append((p, valid, rupees, at))
ids = rng.sample(range(1, n + 1), n)
out = [f"({i}, '{p}', '{v}', {'NULL' if r is None else r}, '{t}')" for i, (p, v, r, t) in zip(ids, rows)]
for i in range(0, n, 400):
    print("INSERT INTO price_entries VALUES\n" + ",\n".join(out[i:i + 400]) + ";")


def known(p, on, until):
    last = {}
    for i, (q, v, r, t) in sorted(zip(ids, rows), key=lambda x: (x[1][3], x[0])):
        if q == p and v <= on and t <= until:
            last[v] = r
    left = [v for v in last if last[v] is not None]
    return last[max(left)] if left else None


bills = []
for b in range(1, m + 1):
    p = f"NET{rng.randint(1, plans):03d}"
    on = first + day * rng.randint(0, 360)
    made = datetime.datetime.combine(on, datetime.time(2)) + day * rng.choice([0, 0, 0, 3, 20])
    if p in seen and rng.random() < 0.3:
        made = rng.choice(seen[p])[1] + datetime.timedelta(seconds=rng.choice([-1, 0, 1]))
    right = known(p, on, made) if b % 5 else None
    bills.append(f"({b}, '{p}', '{on}', '{made}', {rng.choice([499, 549, 599]) if right is None else right})")
for i in range(0, m, 400):
    print("INSERT INTO bills VALUES\n" + ",\n".join(bills[i:i + 400]) + ";")
