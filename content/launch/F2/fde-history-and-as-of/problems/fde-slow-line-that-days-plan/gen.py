# Args: seed lines changes tests. Prints INSERTs: a consistent change log with several changes in a day, and tests around its days.
import datetime
import random
import sys

seed, n, changes, tests = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
day = datetime.timedelta(days=1)
PLANS = {"LITE12": 12, "HOME40": 40, "HOME60": 60, "HOME100": 100, "SHOP200": 200, "GAMER": 300}
names = sorted(PLANS)
now = {f"L-{i}": rng.choice(names) for i in range(1, n + 1)}
busy = sorted(now)[: max(1, n * 2 // 3)]
at, log, days = datetime.date(2027, 1, 1), [], {}
for c in range(1, changes + 1):
    line = log[-1][1] if log and rng.random() < 0.1 else rng.choice(busy)
    to = rng.choice([p for p in names if p != now[line]])
    log.append((c, line, at, now[line], to))
    days.setdefault(line, []).append(at)
    now[line] = to
    if rng.random() < 0.4:
        at += day * rng.randint(1, 2)
rows = []
for t in range(1, tests + 1):
    line = rng.choice(sorted(now))
    if line in days and rng.random() < 0.6:
        on = rng.choice(days[line]) + day * rng.choice([-1, 0, 0, 1])
    else:
        on = datetime.date(2026, 12, 1) + day * rng.randint(0, (at - datetime.date(2026, 12, 1)).days + 30)
    plan = PLANS[rng.choice(names)]
    rows.append((t, line, on, max(0, plan * 80 // 100 + rng.randint(-2, 2))))


def put(name, rows):
    for i in range(0, len(rows), 400):
        text = ["(" + ", ".join(str(v) if isinstance(v, int) else f"'{v}'" for v in r) + ")" for r in rows[i:i + 400]]
        print(f"INSERT INTO {name} VALUES\n" + ",\n".join(text) + ";")


put("plans", list(PLANS.items()))
put("lines", list(now.items()))
rng.shuffle(log)
put("plan_changes", log)
put("speed_tests", rows)
