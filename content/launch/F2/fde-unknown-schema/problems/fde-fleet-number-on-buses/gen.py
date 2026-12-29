# Args: seed buses percent_repeat percent_null. Prints buses; some fleet numbers repeat, some are missing.
import random

seed, n, rep, nul = map(int, input().split())
rng = random.Random(seed)
rows = []
used = []
for i in range(1, n + 1):
    k = rng.randint(1, 100)
    regn = f"CT-07-{rng.randint(0, 9999):04d}"
    if k <= nul:
        f = "NULL"
    else:
        if used and k <= nul + rep:
            v = rng.choice(used)
            if rng.random() < 0.2:
                v = v.lower()
        else:
            v = f"B-{100 + i}"
        used.append(v)
        f = f"'{v}'"
    rows.append((f, regn))
for j in range(0, n, 25):
    rows[j] = rows[max(0, j - 1)]
for i in range(0, n, 500):
    print("INSERT INTO BUS_MST VALUES\n" + ",\n".join(f"({i + j + 1}, {f}, '{r}')" for j, (f, r) in enumerate(rows[i:i + 500])) + ";")
