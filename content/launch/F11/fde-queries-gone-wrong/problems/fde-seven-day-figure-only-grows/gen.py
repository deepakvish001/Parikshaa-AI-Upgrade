# Args: seed branches returns from to. Each branch is closed on its own weekday and for one longer time.
import datetime
import random

seed, b, n, a, z = input().split()
rng = random.Random(int(seed))
print(f"INSERT INTO RPT_PRD VALUES ('{a}', '{z}');")
start = datetime.date.fromisoformat(a) - datetime.timedelta(days=60)
span = (datetime.date.fromisoformat(z) - start).days + 20
closed = {i: (rng.randrange(7), rng.randrange(span)) for i in range(int(b))}
rows = []
while len(rows) < int(n):
    i = rng.randrange(int(b))
    x = rng.randrange(span)
    d = start + datetime.timedelta(days=x)
    if d.weekday() == closed[i][0] or 0 <= x - closed[i][1] < 9:
        continue
    for _ in range(rng.choice([1, 1, 1, 6]) if rng.random() < 0.2 else 1):
        rows.append(f"({len(rows) + 1}, 'BR{i + 1:02d}', '{d}', {rng.choice([rng.randint(-14, 0), rng.randint(1, 30)])})")
for i in range(0, len(rows), 500):
    print("INSERT INTO RTN_LOG VALUES\n" + ",\n".join(rows[i:i + 500]) + ";")
