# Args: seed plazas events. Prints INSERTs: events sent 1 to 6 times, restarted counters, two lanes in one second.
import random
import sys
from datetime import datetime, timedelta

seed, plazas, n = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
rows = []
for p in range(1, plazas + 1):
    at, no = datetime(2026, 3, 9, 5, 0), 0
    for _ in range(n // plazas):
        restarted = rng.random() < 0.02
        no = 1 if restarted else no + 1
        if restarted or rng.random() > 0.25:
            at += timedelta(seconds=rng.randint(1, 1500))
        plate = "NULL" if rng.random() < 0.3 else f"'V{rng.randint(1, 40):02d}'"
        toll = rng.choice([0, 4000, 6500, 9000])
        for k in range(rng.choice([1, 1, 1, 2, 3, 6])):
            got = at + timedelta(seconds=1 if k == 0 else rng.randint(2, 90000))
            rows.append((got, f"'P{p}',{no},{plate},'{at}',{toll},'{got}'"))
rows.sort()
out = [f"({i},{r})" for i, (_, r) in enumerate(rows, 1)]
for i in range(0, len(out), 400):
    print("INSERT INTO evt_in VALUES\n" + ",\n".join(out[i:i + 400]) + ";")
