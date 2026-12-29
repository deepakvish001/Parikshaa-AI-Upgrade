# Args: seed receipts from to. Fine receipts around a period, crowded near its first and last day, in 3 time forms.
import datetime
import random

seed, n, a, b = input().split()
rng = random.Random(int(seed))
a, b = datetime.date.fromisoformat(a), datetime.date.fromisoformat(b)
print(f"INSERT INTO RPT_PRD VALUES ('{a}', '{b}');")
branches = ["CIVIL", "RIVER", "HILL", "PARK", "FORT", "LAKE", "MILL", "TEMPLE", "STATION", "MARKET"]
rows = []
for i in range(1, int(n) + 1):
    k = rng.random()
    if k < 0.2:
        d = b + datetime.timedelta(days=rng.randint(-1, 1))
    elif k < 0.3:
        d = a + datetime.timedelta(days=rng.randint(-1, 1))
    else:
        d = a + datetime.timedelta(days=rng.randint(-40, (b - a).days + 40))
    t = f"{rng.randint(9, 19):02d}:{rng.randint(0, 59):02d}:{rng.randint(0, 59):02d}"
    at = rng.choice([f"{d} {t}", f"{d} {t}", f"{d}T{t}", f"{d}"])
    rows.append(f"({i}, '{rng.choice(branches)}', '{at}', {rng.randint(1, 80) * 50}, '{'Y' if rng.random() < 0.04 else 'N'}')")
for i in range(0, len(rows), 500):
    print("INSERT INTO FINE_RCPT VALUES\n" + ",\n".join(rows[i:i + 500]) + ";")
