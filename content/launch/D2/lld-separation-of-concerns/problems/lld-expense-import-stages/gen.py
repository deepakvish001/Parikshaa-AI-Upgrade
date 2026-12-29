import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
words = ["tea", "bus", "rent", "milk"]
rows = []
while len(rows) < q - 1:
    x = rng.random()
    if x < 0.68:
        day = str(rng.choice([0, 1, 31, 32, rng.randint(1, 31), rng.randint(1, 31), rng.randint(1, 31)]))
        amount = str(rng.choice([0, rng.randint(1, 200), rng.randint(1, 200), rng.randint(1, 1200)]))
        row = [day, rng.choice(words), amount]
        y = rng.random()
        if y < 0.08:
            row.pop(rng.randint(0, 2))
        elif y < 0.14:
            row.append(rng.choice(["7", "extra"]))
        elif y < 0.2:
            row[0] = rng.choice(["x", "-3", "2a"])
        elif y < 0.26:
            row[2] = rng.choice(["ten", "-50", "5-0"])
        rows.append("row " + " ".join(row))
    elif x < 0.73:
        rows.append(f"most {rng.randint(50, 1000)}")
    elif x < (0.84 if kind == "ban" else 0.78):
        rows.append(f"ban {rng.choice(words)}")
    elif x < (0.92 if kind == "room" else 0.88):
        rows.append(f"room {rng.randint(0, 6) if kind != 'large' else rng.randint(0, 300)}")
    elif kind != "large" or rng.random() < 0.2:
        rows.append(rng.choice(["run", "run", "sum"]))
rows.append("run")
print(q)
print("\n".join(rows))
