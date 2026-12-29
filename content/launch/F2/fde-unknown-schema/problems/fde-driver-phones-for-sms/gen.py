# Args: seed drivers. Prints drivers whose phone is typed, NULL, empty, spaces, the default or odd text.
import random

seed, n = map(int, input().split())
rng = random.Random(seed)
names = ["Mohan", "Salma", "Joseph", "Kavita", "Harpreet", "Imran", "Lata", "Biju"]
rows = []
for i in range(1, n + 1):
    k = rng.random()
    if k < 0.18:
        p = "NULL"
    elif k < 0.30:
        p = "''"
    elif k < 0.36:
        p = "'" + " " * rng.randint(1, 10) + "'"
    elif k < 0.55:
        p = "'0000000000'"
    elif k < 0.60:
        p = rng.choice(["' 0000000000'", "'0000000000  '"])
    elif k < 0.66:
        p = rng.choice(["'000'", "'0'", "'00000000000'", "'ask wife'", "'none'", "'landline'"])
    else:
        p = f"'9000{rng.randint(0, 999999):06d}'"
    rows.append(f"({i}, '{rng.choice(names)} {i}', {p})")
print("INSERT INTO DRV_MST VALUES\n" + ",\n".join(rows) + ";")
