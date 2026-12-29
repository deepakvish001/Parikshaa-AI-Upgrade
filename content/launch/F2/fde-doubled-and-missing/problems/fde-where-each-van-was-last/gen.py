# Args: seed vans rows. Prints INSERTs: few distinct times (many ties), late GPS rows, lost clocks, vans never seen.
import random
import sys
from datetime import datetime, timedelta

seed, vans, n = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
names = [f"V{i:03d}" for i in range(1, vans + 1)]
seen = [v for v in names if rng.random() > 0.08] + ["V999"]
print("INSERT INTO van_mst VALUES " + ",".join(f"('{v}','{'N' if rng.random() < 0.1 else 'Y'}')" for v in names) + ";")
start, out = datetime(2026, 3, 10, 5, 0), []
for i in range(1, n + 1):
    late = rng.random() < 0.3
    at = start + timedelta(minutes=30 * (i * 12 // n) - (30 * rng.randint(1, 6) if late else 0))
    src = "G" if late or rng.random() < 0.5 else "B"
    place = "NULL" if rng.random() < 0.06 else (f"'Kilometre {rng.randint(1, 180)}'" if src == "G" else f"'Plaza {rng.randint(1, 9)}'")
    when = "NULL" if rng.random() < 0.05 else f"'{at}'"
    out.append(f"({i},'{rng.choice(seen)}',{when},'{src}',{place})")
for i in range(0, len(out), 400):
    print("INSERT INTO van_sight VALUES\n" + ",\n".join(out[i:i + 400]) + ";")
