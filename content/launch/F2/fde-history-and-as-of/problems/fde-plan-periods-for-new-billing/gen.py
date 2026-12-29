# Args: seed lines rows. Prints INSERTs: plans saved again, stops, several rows for one day, and rows saved out of day order.
import datetime
import random
import sys

seed, lines, n = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
PLANS = ["HOME40", "HOME60", "HOME100"]
rows, last = [], {}
for _ in range(n):
    line = f"L-{rng.randint(1, lines)}"
    if line in last and rng.random() < 0.8:
        day, plan = last[line]
        day += datetime.timedelta(days=rng.choice([0, 0, 1, 7, 30, 45]))
    else:
        day, plan = datetime.date(2026, 1, 1) + datetime.timedelta(days=rng.randint(0, 700)), None
    r = rng.random()
    plan = plan if r < 0.35 else None if r < 0.5 else rng.choice(PLANS)
    last[line] = (day, plan)
    rows.append((line, day, "NULL" if plan is None else f"'{plan}'"))
out = [f"({i}, '{a}', '{b}', {c})" for i, (a, b, c) in enumerate(rows, 1)]
for i in range(0, n, 400):
    print("INSERT INTO plan_log VALUES\n" + ",\n".join(out[i:i + 400]) + ";")
