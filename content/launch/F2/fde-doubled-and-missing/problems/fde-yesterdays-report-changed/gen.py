# Args: seed plazas crossings days. Prints INSERTs: late rows, corrections of toll, plaza and time, cancellations, versions out of order.
import random
import sys
from datetime import datetime, timedelta

seed, plazas, n, days = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
start, out = datetime(2026, 2, 24), []
for i in range(1, n + 1):
    at = start + timedelta(days=rng.randrange(days), seconds=rng.choice([60, 86340, rng.randrange(86400)]))
    plaza, toll, state = rng.randint(1, plazas), rng.choice([4000, 6500, 9000]), "LIVE"
    got = at + timedelta(seconds=rng.choice([2, 2, 2, 2, 2, 9000, 90000, 200000]))
    for rev in range(1, rng.choice([1, 1, 1, 1, 1, 2, 3]) + 1):
        if rev > 1:
            change = rng.choice(["toll", "toll", "void", "time", "plaza"])
            if change == "toll":
                toll = rng.choice([0, 4000, 6500])
            elif change == "void":
                state = "VOID" if state == "LIVE" else "LIVE"
            elif change == "time":
                at += timedelta(minutes=rng.choice([-300, -5, 5, 300]))
            else:
                plaza = rng.randint(1, plazas)
            got += timedelta(seconds=rng.choice([-5000, 3600, 40000, 100000, 300000]))
        if got < at:
            got = at + timedelta(seconds=1)
        out.append(f"('e{i}',{rev},'P{plaza}','{at}',{toll},'{state}','{got}')")
rng.shuffle(out)
for i in range(0, len(out), 400):
    print("INSERT INTO crs_ver VALUES\n" + ",\n".join(out[i:i + 400]) + ";")
