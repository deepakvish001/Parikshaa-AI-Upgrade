# Args: seed payments. Every reason of the list comes up, and many rows without a reference.
import datetime
import random
import sys

seed, n = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
last = datetime.date(2026, 11, 30)
left, right = [], []
for i in range(n):
    ref = f"P{30000 + i}"
    day = last - datetime.timedelta(days=rng.choice([0, 1, 2, rng.randint(3, 29)]))
    paise = rng.choice([45000, 90300, 90300, 110045, 185000])
    kind = rng.choice(["ok"] * 8 + ["parts", "left", "left", "right", "twice", "paid-twice", "round", "differs", "no-ref", "charge", "odd-parts"])
    bills, credits = [paise], [paise]
    if kind == "parts":
        bills = [paise - 20000, 20000]
    elif kind == "left":
        credits = []
    elif kind == "right":
        bills = []
    elif kind == "twice":
        bills = [paise] * rng.choice([2, 2, 3])
    elif kind == "paid-twice":
        credits = [paise] * rng.choice([2, 2, 3])
    elif kind == "round":
        credits = [paise + rng.choice([-101, -100, -45, 5, 55, 100, 101])]
    elif kind == "differs":
        credits = [paise + rng.choice([-9000, 2700])]
    elif kind == "odd-parts":
        bills = [paise - 20000, 30000]
    if kind == "charge":
        right.append(("CHG", None, -rng.choice([500, 1770, 11800])))
        continue
    refs = [None, None] if kind == "no-ref" else [ref, ref]
    left += [(day, refs[0], p) for p in bills]
    right += [("CR", refs[1], p) for p in credits]
rng.shuffle(right)
text = lambda r: "NULL" if r is None else f"'{r}'"
print(f"INSERT INTO stmt_till VALUES ('{last}');")
left = [f"({k + 1}, '{d}', {text(r)}, {p})" for k, (d, r, p) in enumerate(left)]
right = [f"({k + 1}, '{t}', {text(r)}, {p})" for k, (t, r, p) in enumerate(right)]
for table, rows in (("receipt", left), ("bank_line", right)):
    for i in range(0, len(rows), 400):
        print(f"INSERT INTO {table} VALUES\n" + ",\n".join(rows[i:i + 400]) + ";")
