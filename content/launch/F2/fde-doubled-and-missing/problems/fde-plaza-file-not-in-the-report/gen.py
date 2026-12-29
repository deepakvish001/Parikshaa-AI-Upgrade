# Args: seed feeds days. Prints INSERTs: feeds that start and stop, shut days, lost, late, bad and repeated files.
import random
import sys
from datetime import date, datetime, time, timedelta

seed, feeds, days = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
first = date(2026, 1, 20)
F, O, files = [], [], []
for f in range(1, feeds + 1):
    cd = f"P{f}"
    start = first + timedelta(days=rng.choice([-90, -90, 5, days // 2]))
    stop = rng.choice([None, None, first + timedelta(days=days - 9), first + timedelta(days=400)])
    F.append(f"('{cd}','{start}',{'NULL' if stop is None else repr(str(stop))})")
    for k in range(days):
        d = first + timedelta(days=k)
        if rng.random() < 0.05:
            O.append(f"('{cd}','{d}')")
            continue
        if d < start or (stop and d > stop) or rng.random() < 0.07:
            continue
        states = rng.choice([["OK"]] * 8 + [["BAD"], ["BAD", "OK"], ["BAD", "BAD"], ["OK", "OK"]])
        for j, st in enumerate(states):
            late = rng.choice([0, 0, 0, 1, 3])
            came = datetime.combine(d, time(23, rng.randint(0, 59))) + timedelta(days=late, hours=j)
            files.append((came, f"'{cd}','{d}','{came}',{'NULL' if st == 'BAD' else rng.choice([0, 80, 400])},'{st}'"))
files.sort()
files = [f"({i},{r})" for i, (_, r) in enumerate(files, 1)]
print(f"INSERT INTO rpt_range VALUES ('{first}','{first + timedelta(days=days - 1)}');")
for name, rows in (("feed", F), ("feed_off", O), ("file_in", files)):
    for i in range(0, len(rows), 400):
        print(f"INSERT INTO {name} VALUES\n" + ",\n".join(rows[i:i + 400]) + ";")
