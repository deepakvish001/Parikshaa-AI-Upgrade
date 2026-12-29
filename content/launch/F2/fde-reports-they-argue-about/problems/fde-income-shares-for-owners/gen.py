# Args: seed gyms bills. Prints bills of several income lines per gym; round amounts make equal shares and equal remainders common.
import random
import sys

seed, gyms, n = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
lines = ['membership', 'training', 'cafe', 'shop', 'lockers', 'massage', 'day pass']
rows = []
for i in range(1, n + 1):
    g = rng.randrange(gyms)
    line = lines[rng.randrange(3 + g % 5)]
    if g % 3 == 0:
        paise = rng.choice(['50000', '50000', '100000', '0', 'NULL'])
    else:
        paise = rng.choice([str(rng.randint(100, 900000)), str(rng.randint(100, 900000)), '0', 'NULL'])
    rows.append(f"({i}, 'Gym {g + 1:02d}', '{line}', {paise})")
for i in range(0, len(rows), 250):
    print("INSERT INTO bills VALUES\n" + ",\n".join(rows[i:i + 250]) + ";")
