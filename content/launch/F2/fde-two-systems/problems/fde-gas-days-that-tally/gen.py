# Args: seed days bills. Each day is right, does not tally, or tallies by luck (swap, wrong bill, twice and missing).
import datetime
import random
import sys

seed, days, bills = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
book, slip, memo = [], [], 1000
for d in range(days):
    day = datetime.date(2026, 4, 1) + datetime.timedelta(days=d)
    left = []
    for _ in range(rng.randint(3, bills)):
        memo += 1
        left.append([f"C-{memo}", rng.choice([45000, 90300, 90300, 90300, 110000, 185000])])
    right = [row[:] for row in left]
    kind = rng.choice(["right", "right", "off", "swap", "wrong-bill", "twice", "parts"])
    if kind == "off":
        right[0][1] += rng.choice([-9000, 2700])
    elif kind == "swap":
        right[0][1], right[1][1] = right[1][1], right[0][1]
    elif kind == "wrong-bill":
        right[0][0] = f"C-{memo + 500000}"
    elif kind == "twice":
        left[0][1] = left[1][1] = right[0][1] = right[1][1] = 90300
        left[1][0] = left[0][0]
    elif kind == "parts":
        right.append([right[0][0], 20000])
        right[0][1] -= 20000
    rng.shuffle(right)
    book += [(day, m, a) for m, a in left]
    slip += [(day, m, a) for m, a in right]
for table, rows in (("day_book", book), ("cash_slip", slip)):
    rows = [f"({k + 1}, '{day}', '{m}', {a})" for k, (day, m, a) in enumerate(rows)]
    for i in range(0, len(rows), 400):
        print(f"INSERT INTO {table} VALUES\n" + ",\n".join(rows[i:i + 400]) + ";")
