# Args: seed lines rows months. Prints INSERTs: status rows, many on the evening of a last day, some twice in one second.
import datetime
import random
import sys

seed, lines, n, months = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
first = datetime.datetime(2027, 1, 1)
asked = [f"{2026 + (k + 11) // 12}-{(k + 11) % 12 + 1:02d}" for k in range(months)]
print("INSERT INTO report_months VALUES " + ",".join(f"('{m}')" for m in rng.sample(asked, months)) + ";")
rows = []
for _ in range(n):
    at = first + datetime.timedelta(seconds=rng.randint(0, 370 * 86400))
    if rng.random() < 0.25:
        at = at.replace(day=1, hour=0, minute=0, second=0) - datetime.timedelta(seconds=rng.choice([0, 1, 3600, 80000]))
    line = f"L-{rng.randint(1, lines)}"
    rows.append((line, at, rng.choice(["live", "live", "paused", "closed"])))
    if rng.random() < 0.08:
        rows.append((line, at, rng.choice(["live", "paused", "closed"])))
ids = rng.sample(range(1, len(rows) * 2), len(rows))
out = [f"({i}, '{a}', '{b}', '{c}')" for i, (a, b, c) in zip(ids, rows)]
for i in range(0, len(out), 400):
    print("INSERT INTO line_status_log VALUES\n" + ",\n".join(out[i:i + 400]) + ";")
