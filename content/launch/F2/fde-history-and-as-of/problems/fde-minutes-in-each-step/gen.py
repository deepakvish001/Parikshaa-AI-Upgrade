# Args: seed requests steps. Prints INSERTs: requests that go back, notes, equal minutes, drops, and visits planned after now.
import datetime
import random
import sys

seed, n, most = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
now = datetime.datetime(2027, 6, 1, 12, 0)
STEPS = ["asked", "survey", "cable", "customer", "cable", "customer", "dropped", "live"]
rows = []
for r in range(1, n + 1):
    at = now - datetime.timedelta(minutes=rng.randint(0, 1500 * most))
    step = "asked"
    for _ in range(rng.randint(1, most * 2)):
        rows.append((r, at, step))
        at += datetime.timedelta(minutes=rng.choice([0, 1, 7, rng.randint(1, 3000)]))
        step = step if rng.random() < 0.15 else rng.choice(STEPS)
out = [f"({i}, {r}, '{at:%Y-%m-%d %H:%M}', '{s}')" for i, (r, at, s) in enumerate(rows, 1)]
rng.shuffle(out)
print(f"INSERT INTO report_now VALUES ('{now:%Y-%m-%d %H:%M}');")
for i in range(0, len(out), 400):
    print("INSERT INTO request_log VALUES\n" + ",\n".join(out[i:i + 400]) + ";")
