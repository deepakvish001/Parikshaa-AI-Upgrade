# Args: seed waybills. Prints waybills with 0 to 6 receipts each, and receipts that belong to no waybill.
import datetime
import random

seed, n = map(int, input().split())
rng = random.Random(seed)
way, rct = [], []
for i in range(1, n + 1):
    wb = 10000 + i
    d = datetime.date(2026, 1, 1) + datetime.timedelta(days=i * 300 // n)
    way.append(f"({wb}, '{d}', {rng.randint(1, 90)})")
    for _ in range(rng.choices([0, 1, 2, 3, 6], [8, 78, 9, 4, 1])[0]):
        rct.append((str(wb), "NULL" if rng.random() < 0.05 else str(rng.randint(0, 90) * 50)))
for _ in range(n // 20):
    rct.append((rng.choice(["NULL", str(90000 + rng.randint(1, 9))]), str(rng.randint(1, 90) * 50)))
rng.shuffle(rct)
for i in range(0, n, 500):
    print("INSERT INTO WAYBL VALUES\n" + ",\n".join(way[i:i + 500]) + ";")
for i in range(0, len(rct), 500):
    print("INSERT INTO CASH_RCT VALUES\n" + ",\n".join(f"({i + j + 1}, {w}, {a})" for j, (w, a) in enumerate(rct[i:i + 500])) + ";")
