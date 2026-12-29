import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
names = ["m1", "m2", "m3"][: 2 if kind == "own" else 3]
slots = ["chips", "nuts", "cola"]
rows, service, credit = [], {}, {}


def start(m):
    pool = {"own": ["smallest"], "mix": ["largest", "smallest"]}.get(kind, ["largest", "largest", "smallest"])
    rows.append(f"new {m} {rng.choice(pool)}")
    rows.append(f"open {m}")
    rows.append(f"load {m} {rng.choice(slots)} {rng.randint(1, 14)} {rng.randint(1, 5)}")
    service[m], credit[m] = True, 0


for m in names:
    if len(rows) + 4 < q:
        start(m)
while len(rows) < q - 1:
    m = rng.choice(list(service))
    x = rng.random()
    if x < 0.01 and len(rows) + 4 < q:
        start(m)
    elif service[m]:
        if x < 0.35:
            rows.append(f"load {m} {rng.choice(slots)} {rng.randint(1, 60 if kind == 'large' else 14)} {rng.randint(1, 4)}")
        elif x < 0.55:
            rows.append(f"coins {m} {rng.choice([1, 2, 2, 5, 5, 10, 20, 3])} {rng.randint(1, 2 if kind == 'poor' else 6)}")
        elif x < 0.65:
            rows.append(rng.choice([f"buy {m} chips", f"insert {m} 5", f"open {m}", f"cash {m}"]))
        else:
            rows.append(f"close {m}")
            service[m] = False
    elif x < 0.45:
        rows.append(f"insert {m} {rng.choice([1, 2, 2, 5, 5, 10, 10, 20, 50])}")
        credit[m] += 1
    elif x < 0.75:
        rows.append(f"buy {m} {rng.choice(slots)}")
    elif x < 0.8 and len(rows) + 3 < q:
        rows += [f"cancel {m}", f"open {m}"]
        service[m] = True
    elif x < 0.82:
        rows.append(rng.choice([f"close {m}", f"load {m} nuts 5 5", f"coins {m} 5 5", f"open {m}"]))
        if rows[-1].startswith("open"):
            rows.pop()
    else:
        rows.append(f"{rng.choice(['take', 'take', 'credit', 'cash', 'cash'])} {m}")
rows.append(f"cash {rng.choice(names[:len(service)])}")
print(q)
print("\n".join(rows))
