# Args: seed vans rows. Prints INSERTs: one plate typed many ways, few distinct dates so that every rule must decide, rows without a number.
import random
import sys

seed, vans, n = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
plates = [("KL", str(rng.randint(1, 14)), rng.choice(["A", "AB", "C"]), str(1000 + v)) for v in range(vans)]
sql = lambda v: "NULL" if v is None else f"'{v}'"
out = []
for i in range(1, n + 1):
    text = rng.choice([" ", "-", ".", "", " - "]).join(rng.choice(plates))
    text = text.lower() if rng.random() < 0.3 else text
    text = rng.choice([None, "", " ", "--"]) if rng.random() < 0.04 else text
    checked = rng.choice(["Y", "Y", "N", None])
    valid = rng.choice([None, "2026-03-31", "2026-09-30", "2026-12-31"])
    changed = rng.choice(["2025-12-01", "2026-01-15", "2026-02-20"])
    out.append(f"({i},{sql(text)},'Dairy {rng.randint(1, 6)}',{sql(checked)},{sql(valid)},'{changed}')")
rng.shuffle(out)
for i in range(0, len(out), 400):
    print("INSERT INTO van_reg VALUES\n" + ",\n".join(out[i:i + 400]) + ";")
