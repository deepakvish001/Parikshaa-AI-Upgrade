# Args: seed buses trips. Prints a bus list with NULL and repeated numbers, and trips with orphan and NULL codes.
import datetime
import random

seed, nb, nt = map(int, input().split())
rng = random.Random(seed)
bus = []
for i in range(1, nb + 1):
    f = "NULL" if rng.random() < 0.05 else f"'B-{100 + rng.randint(0, nb)}'"
    bus.append(f"({i}, {f}, 'CT-07-{i:04d}')")
print("INSERT INTO BUS_MST VALUES\n" + ",\n".join(bus) + ";")
day = datetime.date(2026, 1, 1)
rows = []
for i in range(1, nt + 1):
    back = rng.randint(0, 200) if rng.random() < 0.1 else 0
    d = day + datetime.timedelta(days=i * 300 // nt - back)
    k = rng.random()
    if k < 0.04:
        b = "NULL"
    elif k < 0.08:
        b = f"'b-{100 + rng.randint(0, nb)}'"
    else:
        b = f"'B-{100 + rng.randint(0, nb + nb // 8)}'"
    rows.append(f"({i}, '{d}', 'R{rng.randint(1, 40)}', {b})")
for i in range(0, nt, 500):
    print("INSERT INTO TRIP_LOG VALUES\n" + ",\n".join(rows[i:i + 500]) + ";")
