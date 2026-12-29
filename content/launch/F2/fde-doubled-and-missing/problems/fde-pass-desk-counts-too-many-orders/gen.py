# Args: seed dairies tries. Prints INSERTs: chains of retries with steps near 15 minutes, quick next orders, mixed vans.
import random
import sys
from datetime import datetime, timedelta

seed, dairies, n = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
vans = [(f"D{d}", f"V{d:02d}{k}") for d in range(1, dairies + 1) for k in range(rng.randint(1, 5))]
clock = {v: datetime(2026, 3, 1, 8) + timedelta(minutes=rng.randint(0, 60)) for v in vans}
rows = []
for _ in range(n):
    v = rng.choice(vans)
    rows.append((v, clock[v], rng.choice(["PAID", "FAIL", "FAIL", "TOUT"])))
    clock[v] += timedelta(seconds=rng.choice([0, 20, 90, 600, 899, 900, 900, 901, 1500, 20000]))
order = list(range(1, n + 1))
rng.shuffle(order)
out = [f"({i},'{v[0]}','{v[1]}','{at}','{st}')" for i, (v, at, st) in zip(order, rows)]
for i in range(0, len(out), 400):
    print("INSERT INTO pass_try VALUES\n" + ",\n".join(out[i:i + 400]) + ";")
