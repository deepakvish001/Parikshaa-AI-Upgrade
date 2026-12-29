# Args: seed fines. Part payments of equal size, bounced ones, several waivers, some fines overpaid, some rows of old fines.
import random

seed, n = map(int, input().split())
rng = random.Random(seed)
chg, pay, wvr = [], [], []
for i in range(1, n + 1):
    c = rng.randint(2, 80) * 100
    chg.append(f"({i}, 'BR{rng.randint(1, 14):02d}', {c})")
    k = rng.choice([0, 0, 1, 1, 1, 2, 2, 3])
    part = c // k if k and rng.random() < 0.5 else rng.randint(1, 20) * 50
    for _ in range(k):
        pay.append((i, part if rng.random() < 0.7 else rng.randint(1, 20) * 50, "BNC" if rng.random() < 0.12 else "OK"))
    for _ in range(rng.choice([0, 0, 0, 1, 1, 2, 3])):
        wvr.append((i, rng.choice([50, 100, 100, 200, rng.randint(1, 9) * 50])))
for _ in range(n // 50):
    pay.append((n + rng.randint(1, 500), 500, "OK"))
    wvr.append((n + rng.randint(1, 500), 100))
rng.shuffle(pay)
rng.shuffle(wvr)
pay = [f"({j}, {a}, {b}, '{s}')" for j, (a, b, s) in enumerate(pay, 1)]
wvr = [f"({j}, {a}, {b})" for j, (a, b) in enumerate(wvr, 1)]
for table, rows in (("FN_CHG", chg), ("FN_PAY", pay), ("FN_WVR", wvr)):
    for i in range(0, len(rows), 500):
        print(f"INSERT INTO {table} VALUES\n" + ",\n".join(rows[i:i + 500]) + ";")
