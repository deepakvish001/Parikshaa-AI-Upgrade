# Args: seed gyms rows. Prints joinings with sources typed in many ways, empty ones, and equal fees so that ties are common.
import random
import sys

seed, gyms, n = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
names = ['Aundh', 'Baner', 'Hadapsar', 'Kharadi', 'Kothrud', 'Magarpatta', 'Pashan', 'Viman Nagar', 'Wakad', 'Warje'][:gyms]
sources = ['instagram', 'Instagram', 'friend', ' Friend', 'walk-in', 'Walk-in ', 'flyer', 'radio', 'Others', 'others ', '', '  ', None, 'bus back', 'housing society', 'office tie-up']
rows = []
for i in range(1, n + 1):
    s = rng.choice(sources)
    s = 'NULL' if s is None else f"'{s}'"
    day = f"2026-{rng.randint(4, 6):02d}-{rng.randint(1, 30):02d}"
    rows.append(f"({i}, '{rng.choice(names)}', '{day}', {s}, {rng.choice([90000, 180000, 180000, 250000])})")
for i in range(0, len(rows), 250):
    print("INSERT INTO joinings VALUES\n" + ",\n".join(rows[i:i + 250]) + ";")
