# Args: seed tickets holidays. Prints promises, working hours with a lunch break, holidays and tickets of May and June 2026.
import datetime as dt
import random
import sys

seed, n, off = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
print("INSERT INTO promises VALUES ('RED', 240), ('NORMAL', 900), ('LOW', 2250);")
hours = [f"({d}, '{a}', '{b}')" for d in range(1, 6) for a, b in (('09:30', '13:00'), ('14:00', '18:00'))] + ["(6, '09:30', '13:00')"]
print("INSERT INTO work_hours VALUES " + ", ".join(hours) + ";")
free = rng.sample([dt.date(2026, 5, 1) + dt.timedelta(days=i) for i in range(60)], off)
if free:
    print("INSERT INTO holidays VALUES " + ", ".join(f"('{d}')" for d in sorted(free)) + ";")
now = dt.datetime(2026, 6, 30, 18, 0)
rows = []
for i in range(1, n + 1):
    start = dt.datetime(2026, 5, 1) + dt.timedelta(days=rng.randint(0, 59), hours=rng.randint(6, 21), minutes=rng.choice([0, 0, 15, 30, 47]))
    start = min(start, now)
    end = start + dt.timedelta(minutes=rng.choice([0, 25, 90, 240, 330, 1440, 2880, 4320, 5760, 10080, 14000]) + rng.choice([0, 0, 30, 61]))
    fixed = 'NULL' if end > now or rng.random() < 0.1 else f"'{end:%Y-%m-%d %H:%M}'"
    rows.append(f"({i}, 'G{rng.randint(1, 9):02d}', 'machine {rng.randint(1, 40)}', '{rng.choice(['RED', 'NORMAL', 'LOW'])}', '{start:%Y-%m-%d %H:%M}', {fixed})")
for i in range(0, len(rows), 250):
    print("INSERT INTO tickets VALUES\n" + ",\n".join(rows[i:i + 250]) + ";")
