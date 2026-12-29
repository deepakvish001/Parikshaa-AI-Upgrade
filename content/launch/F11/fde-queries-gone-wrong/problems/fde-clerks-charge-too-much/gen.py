# Args: seed returns. Days late crowd around 0, 1 and whole weeks; some prices are low or missing.
import datetime
import random

seed, n = map(int, input().split())
rng = random.Random(seed)
print("INSERT INTO RATE_MST VALUES ('GEN', 500), ('STU', 200), ('SEN', 0), ('INS', 1250);")
rows = []
for i in range(1, n + 1):
    due = datetime.date(2026, 1, 1) + datetime.timedelta(days=rng.randint(0, 330))
    late = rng.choice([rng.randint(-14, 0), rng.randint(1, 6), 7 * rng.randint(1, 5), rng.randint(1, 40), rng.randint(20, 400)])
    price = "NULL" if rng.random() < 0.15 else rng.choice([rng.randint(5, 40) * 100, rng.randint(40, 900) * 100])
    cat = rng.choice(["GEN", "GEN", "STU", "STU", "SEN", "INS"])
    rows.append(f"({i}, 'BR{rng.randint(1, 14):02d}', '{cat}', '{due}', '{due + datetime.timedelta(days=late)}', {price})")
for i in range(0, n, 500):
    print("INSERT INTO RTN_BK VALUES\n" + ",\n".join(rows[i:i + 500]) + ";")
