import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
files = ["marks.csv", "old.csv.txt", "names.list", "notes.txt", "mycsv", "day.log", "a.b.list", "readme"]
if kind == "dots":
    files = ["x.csv.bak", "x.bak.csv", "csv", "list", "x.list.csv", ".csv", "csv.", "to.log.txt"]
whos = ["plain", "office", "audit"] if kind != "audit" else ["audit", "audit", "office"]
rows = []
while len(rows) < q:
    x = rng.random()
    who, file = rng.choice(whos), rng.choice(files)
    if x < 0.5:
        n = rng.randint(1, 40 if kind == "long" else 8)
        rows.append(f"load {who} {file} " + "".join(rng.choice("abc7,,;;") for _ in range(n)))
    elif x < 0.92:
        rows.append(f"fields {who} {file}")
    else:
        rows.append("defaults")
print(q)
print("\n".join(rows))
