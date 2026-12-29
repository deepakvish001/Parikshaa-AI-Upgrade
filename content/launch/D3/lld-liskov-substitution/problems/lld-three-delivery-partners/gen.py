import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
weights = [1, 999, 1000, 1001, 1999, 2000, 2001, 4999, 5000, 5001, 10000, 10001, 15001, 20000]
ways = [1, 2, 3, 7, 19, 20, 21, 40, 41, 60]
kinds = ["cycle", "van", "drone", "walk"]
rng.shuffle(kinds)
if kind == "twins":
    kinds = [kinds[0], kinds[1], kinds[0], kinds[1]]
rows, names = [], []
ids = [f"p{i}" for i in range(6 if kind != "large" else 200)]
def parcel():
    g = rng.choice(weights) if rng.random() < 0.6 else rng.randint(1, 20000)
    return f"{g} {rng.choice(ways) if rng.random() < 0.6 else rng.randint(1, 60)}"
while len(rows) < q - 2:
    x = rng.random()
    if len(names) < len(kinds) and (x < 0.25 or not names):
        names.append(kinds[len(names)] + "-" + str(len(names) + 1))
        rows.append(f"partner {names[-1]} {kinds[len(names) - 1]}")
    elif x < 0.32:
        rows.append(f"test {rng.choice(names)}")
    elif x < 0.42:
        rows.append(f"quote {rng.choice(names)} {parcel()}")
    elif x < 0.55:
        rows.append(f"due {rng.choice(names)}")
    elif x < 0.82:
        rows.append(f"send {rng.choice(ids)} {parcel()}")
    elif x < 0.95:
        rows.append(f"cancel {rng.choice(ids)}")
    else:
        rows.append("total")
rows += [f"due {names[0]}", "total"]
print(len(rows))
print("\n".join(rows))
