# Args: seed vans trips. Prints INSERTs: trips past 0 to 5 booths, repeated loads, lost slips, tolls without a trip.
import random
import sys

seed, vans, n = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
trips, tolls = [], []
for t in range(1, n + 1):
    van = f"V{rng.randint(1, vans):02d}"
    litres = "NULL" if rng.random() < 0.08 else rng.choice([800, 1000, 1200, 1500, 2000])
    trips.append(f"({t},'{van}',{litres})")
    for _ in range(rng.choice([0, 1, 1, 2, 3, 5])):
        trip = "NULL" if rng.random() < 0.05 else t
        tolls.append(f"({len(tolls) + 1},{trip},{rng.choice([4000, 6500, 9000])})")
for name, rows in (("van_trip", trips), ("toll_evt", tolls)):
    for i in range(0, len(rows), 400):
        print(f"INSERT INTO {name} VALUES\n" + ",\n".join(rows[i:i + 400]) + ";")
