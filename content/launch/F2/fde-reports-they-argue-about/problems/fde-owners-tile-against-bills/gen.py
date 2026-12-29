# Args: seed gyms bills. Prints bills around May 2026 with late, voided and practice ones, and a tile worked out as the nightly job does, sometimes wrong by more.
import datetime as dt
import random
import sys

seed, gyms, n = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
codes = [f"G{i + 1:02d}" for i in range(gyms)]
shown = {c: 0 for c in codes}
rows = []
for i in range(1, n + 1):
    code = rng.choice(codes[:-1] or codes)
    day = dt.datetime(2026, 5, 1) + dt.timedelta(days=rng.randint(-2, 32))
    run = day + dt.timedelta(hours=26)
    entered = rng.choice([day + dt.timedelta(minutes=rng.randint(300, 1400)), day + dt.timedelta(minutes=rng.randint(300, 1400)),
                          run - dt.timedelta(seconds=rng.choice([1, 600, 5000])), run + dt.timedelta(seconds=rng.choice([0, 1, 90000, 700000]))])
    voided = None
    if rng.random() < 0.25:
        voided = max(entered + dt.timedelta(minutes=1), rng.choice([entered + dt.timedelta(minutes=2), run, run - dt.timedelta(seconds=1), run + dt.timedelta(days=3)]))
    desk = rng.choice(['front', 'front', 'cafe', 'TEST', 'test pool', None])
    paise = rng.randint(1, 60) * 5000
    if day.month == 5 and entered < run and (voided is None or voided >= run):
        shown[code] += paise
    d = 'NULL' if desk is None else f"'{desk}'"
    v = 'NULL' if voided is None else f"'{voided:%Y-%m-%d %H:%M:%S}'"
    rows.append(f"({i}, '{code}', '{day:%Y-%m-%d}', {paise}, {d}, '{entered:%Y-%m-%d %H:%M:%S}', {v})")
print("INSERT INTO gyms VALUES " + ", ".join(f"('{c}', 'Area {c}')" for c in codes) + ";")
tiles = [f"('{c}', {shown[c] + rng.choice([0, 0, 0, 12500, -5000])})" for c in codes if rng.random() < 0.9]
if tiles:
    print("INSERT INTO tile VALUES " + ", ".join(tiles) + ";")
for i in range(0, len(rows), 250):
    print("INSERT INTO bills VALUES\n" + ",\n".join(rows[i:i + 250]) + ";")
