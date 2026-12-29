# Args: seed export-time gyms swipes. Prints gyms and swipes of about three weeks up to the export, with re-entries on the same day.
import datetime as dt
import random
import sys

seed, day, clock, gyms, n = sys.stdin.readline().split()
rng = random.Random(int(seed))
taken = dt.datetime.fromisoformat(f"{day} {clock}")
codes = ['AUN', 'BNR', 'HDP', 'KHD', 'KTD', 'MGP', 'PSN', 'VMN', 'WKD', 'WRJ'][:int(gyms)]
print("INSERT INTO gyms VALUES " + ", ".join(f"('{c}', 'Area {c}')" for c in codes) + ";")
print(f"INSERT INTO export_info VALUES ('{taken:%Y-%m-%d %H:%M}');")
rows = []
while len(rows) < int(n):
    at = taken - dt.timedelta(minutes=rng.randrange(1, 60 * 24 * 20))
    code, who = rng.choice(codes[:-1] if len(codes) > 2 else codes), rng.randint(1, 60)
    rows.append((code, who, at))
    if rng.random() < 0.3:
        back = at + dt.timedelta(minutes=rng.randint(1, 90))
        if back < taken:
            rows.append((code, who, back))
rows.sort(key=lambda r: r[2])
text = [f"({i}, '{c}', {w}, '{t:%Y-%m-%d %H:%M}')" for i, (c, w, t) in enumerate(rows, 1)]
for i in range(0, len(text), 250):
    print("INSERT INTO door_log VALUES\n" + ",\n".join(text[i:i + 250]) + ";")
