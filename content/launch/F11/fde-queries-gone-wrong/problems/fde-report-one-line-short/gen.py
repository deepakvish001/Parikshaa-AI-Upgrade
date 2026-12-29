# Args: seed branches books. A few branches are closed, some quiet ones have few books, so many cells are 0.
import datetime
import random

seed, b, n = map(int, input().split())
rng = random.Random(seed)
run = datetime.date(2026, 11, 30)
print(f"INSERT INTO RUN_DAY VALUES ('{run}');")
names = [f"BR{i:02d}" for i in range(1, b + 1)]
print("INSERT INTO BR_MST VALUES " + ", ".join(f"('{x}', '{'N' if i % 7 == 3 else 'Y'}')" for i, x in enumerate(names)) + ";")
print("INSERT INTO BAND_MST VALUES (1, 1, 7), (2, 8, 30), (3, 31, 90), (4, 91, 180), (5, 181, NULL);")
quiet = [x for i, x in enumerate(names) if i % 4 == 1]
busy = [x for x in names if x not in quiet]
rows = []
for i in range(1, n + 1):
    br = rng.choice(quiet) if rng.random() < 0.006 else rng.choice(busy)
    due = run - datetime.timedelta(days=rng.choice([rng.randint(-14, 9), rng.randint(5, 35), rng.randint(20, 400)]))
    ret = "NULL"
    if br in quiet and rng.random() < 0.5 or rng.random() < 0.4:
        ret = f"'{min(run, due + datetime.timedelta(days=rng.randint(0, 30)))}'"
    rows.append(f"({i}, '{br}', '{due}', {ret})")
for i in range(0, n, 500):
    print("INSERT INTO ISSUE_REG VALUES\n" + ",\n".join(rows[i:i + 500]) + ";")
