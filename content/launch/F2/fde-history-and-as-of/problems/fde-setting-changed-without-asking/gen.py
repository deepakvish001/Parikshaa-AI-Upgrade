# Args: seed accounts rows complaints. Prints INSERTs: changes, nightly copies, cleared values, late rows and equal seconds.
import datetime
import random
import sys

seed, accounts, n, m = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
SETTINGS = ["paper_bill", "auto_renew", "sms_alerts"]
WHO = ["app", "shop-Kota", "shop-Bundi", "care-Leela", "care-Farhan"]
q = lambda v: "NULL" if v is None else f"'{v}'"
at = datetime.datetime(2027, 8, 1, 8, 0, 0)
now, rows, times = {}, [], []
for _ in range(n):
    key = (f"A-{rng.randint(1, accounts)}", rng.choice(SETTINGS))
    old = now.get(key)
    if rng.random() < 0.45:
        new, who = old, "night-copy"
    else:
        new, who = rng.choice([None, "yes", "no", "yes", "no"]), rng.choice(WHO)
    now[key] = new
    rows.append((*key, old, new, who, at))
    times.append((key, at))
    if rng.random() < 0.8:
        at += datetime.timedelta(seconds=rng.randint(1, 900))
late = [i for i in range(n) if rng.random() < 0.15]
rng.shuffle(late)
held = set(late)
ids = [0] * n
for log_id, i in enumerate([i for i in range(n) if i not in held] + late, 1):
    ids[i] = log_id
out = [f"({ids[i]}, '{a}', '{s}', {q(o)}, {q(v)}, '{w}', '{t}')" for i, (a, s, o, v, w, t) in enumerate(rows)]
for i in range(0, n, 400):
    print("INSERT INTO settings_log VALUES\n" + ",\n".join(out[i:i + 400]) + ";")
asked = []
for c in range(1, m + 1):
    (a, s), t = rng.choice(times)
    t += datetime.timedelta(seconds=rng.choice([0, 0, 1, 3600, 86400]))
    asked.append(f"({c}, '{a}', '{s}', '{t}')")
print("INSERT INTO complaints VALUES\n" + ",\n".join(asked) + ";")
