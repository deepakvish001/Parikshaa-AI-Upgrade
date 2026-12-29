# Args: seed gyms receipts. Prints gyms opened before or during 2026 and receipts of January to June, with closed months, refunds and cancelled ones.
import random
import sys

seed, gyms, n = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
names, opening, shut = [], {}, {}
for i in range(gyms):
    code = f"G{i + 1:02d}"
    names.append(code)
    first = rng.choice([0, 0, 0, 2, 3, 4, 6, 8])
    opening[code] = max(1, first)
    day = '2024-05-01' if first == 0 else f"2026-{first:02d}-{rng.randint(1, 28):02d}"
    shut[code] = set(rng.sample(range(1, 7), rng.choice([0, 1, 1, 2])))
    names[-1] = (code, day)
print("INSERT INTO gyms VALUES " + ", ".join(f"('{c}', '{d}')" for c, d in names) + ";")
rows = []
while len(rows) < n:
    code, day = rng.choice(names)
    if opening[code] > 6:
        if all(opening[c] > 6 for c, _ in names):
            break
        continue
    month = rng.randint(opening[code], 6)
    status = 'X' if month in shut[code] else rng.choice('PPPPX')
    if month in shut[code] and rng.random() < 0.8:
        continue
    low = int(day[8:]) if day.startswith('2026') and int(day[5:7]) == month else 1
    paise = rng.choice([150000, 250000, 400000, 900000, -100000, -250000])
    rows.append(f"({len(rows) + 1}, '{code}', '2026-{month:02d}-{rng.randint(low, 30 if month != 2 else 28):02d}', {paise}, '{status}')")
for i in range(0, len(rows), 250):
    print("INSERT INTO pt_receipts VALUES\n" + ",\n".join(rows[i:i + 250]) + ";")
