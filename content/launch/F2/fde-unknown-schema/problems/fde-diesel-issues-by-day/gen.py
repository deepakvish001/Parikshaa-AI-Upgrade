# Args: seed first_day days per_day. Prints diesel rows, some at night, some with no time, with lost days.
import datetime
import random

seed, first, days, per = input().split()
seed, days, per = int(seed), int(days), int(per)
rng = random.Random(seed)
y, m, d = map(int, first.split("-"))
start = datetime.datetime(y, m, d, 4, 0)
rows = []
lost = set()
for _ in range(days // 25):
    a = rng.randrange(1, days - 1)
    lost.update(range(a, min(days - 1, a + rng.randint(1, 4))))
for i in range(days):
    if i in lost:
        continue
    for _ in range(rng.randint(1, 2 * per - 1)):
        minute = rng.choice([rng.randrange(0, 1440), rng.randrange(1200, 1440), 0, 1439])
        t = start + datetime.timedelta(days=i, minutes=minute)
        rows.append(f"{t:%Y-%m-%d %H:%M}")
for _ in range(1 + len(rows) // 60):
    rows.insert(rng.randrange(len(rows)), "1900-01-01 00:00")
out = [f"({i + 1}, '{t}', 'B-{rng.randint(1, 60)}', {rng.randint(20, 160)})" for i, t in enumerate(rows)]
for i in range(0, len(out), 500):
    print("INSERT INTO DSL_ISS VALUES\n" + ",\n".join(out[i:i + 500]) + ";")
