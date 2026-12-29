# Args: seed rows first_year years. Prints attendance rows; codes come into use and go out of use.
import datetime
import random

seed, n, y0, years = map(int, input().split())
rng = random.Random(seed)
codes = ["P", "A", "p", "W", "X", "7", "L", "HL", "", "P "]
span = years * 365
use = {c: sorted(rng.sample(range(span), 2)) for c in codes}
use["P"] = [0, span - 1]
rows = []
for i in range(1, n + 1):
    c = rng.choice(["P", "P", "P", "A"] + codes)
    lo, hi = use[c]
    d = datetime.date(y0, 1, 1) + datetime.timedelta(days=rng.randint(lo, hi))
    adt = "NULL" if rng.random() < 0.03 else f"'{d:%d-%m-%Y}'"
    sts = "NULL" if rng.random() < 0.04 else f"'{c}'"
    rows.append(f"({i}, {rng.randint(1, 400)}, {adt}, {sts})")
for i in range(0, n, 500):
    print("INSERT INTO ATT_REG VALUES\n" + ",\n".join(rows[i:i + 500]) + ";")
