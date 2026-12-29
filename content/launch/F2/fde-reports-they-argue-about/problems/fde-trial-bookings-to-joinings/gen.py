# Args: seed leads campaigns. Prints a lead log where people click, book, cancel, come and join in many orders, some in the same minute.
import datetime as dt
import random
import sys

seed, leads, k = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
codes = [f"C{i:02d}" for i in range(1, k + 1)]
print("INSERT INTO campaigns VALUES " + ", ".join(f"('{c}', 'Campaign {c}')" for c in codes) + ";")
events = []
for lead in range(1, leads + 1):
    at = dt.datetime(2026, 1, 1) + dt.timedelta(minutes=rng.randrange(60 * 24 * 60))
    plan = rng.choice([
        ['CLICK'], ['CLICK', 'BOOK'], ['CLICK', 'BOOK', 'CAME', 'JOIN'], ['CLICK', 'BOOK', 'CANCEL', 'CAME', 'JOIN'],
        ['CLICK', 'BOOK', 'CANCEL', 'BOOK', 'CAME', 'JOIN'], ['CLICK', 'CAME', 'BOOK', 'JOIN'], ['BOOK', 'CLICK', 'CAME', 'JOIN'],
        ['CLICK', 'BOOK', 'CLICK', 'BOOK', 'CAME'], ['CLICK', 'JOIN', 'BOOK', 'CAME'], ['BOOK', 'CAME', 'JOIN'],
        ['CLICK', 'BOOK', 'CANCEL', 'CAME', 'BOOK', 'CAME', 'JOIN'], ['CLICK', 'BOOK', 'CAME', 'CANCEL', 'JOIN']])
    if rng.random() < 0.3:
        plan = [rng.choice(['CLICK', 'BOOK', 'CANCEL', 'CAME', 'JOIN']) for _ in range(rng.randint(2, 9))]
    for step in plan:
        camp = f"'{rng.choice(codes[:-1] or codes)}'" if step == 'CLICK' else 'NULL'
        events.append((at, len(events), lead, step, camp))
        at += dt.timedelta(minutes=rng.choice([0, 0, 1, 40, 1440, 4320, 10080, 14400, 20160]))
events.sort()
rows = [f"({i}, {lead}, '{step}', {camp}, '{at:%Y-%m-%d %H:%M}')" for i, (at, _, lead, step, camp) in enumerate(events, 1)]
for i in range(0, len(rows), 250):
    print("INSERT INTO lead_log VALUES\n" + ",\n".join(rows[i:i + 250]) + ";")
