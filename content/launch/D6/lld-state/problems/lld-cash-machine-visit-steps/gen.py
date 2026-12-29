import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
cards = ["asha", "ravi", "meena", "john"]
spots = ["m1", "m2"] if kind != "one" else ["m1"]
big = kind == "large"
rows = []
pins = {}
for c in cards[:3]:
    pins[c] = rng.randint(1000, 9999)
    rows.append(f"card {c} {pins[c]} {rng.randint(0, 1000000 if big else 1500)}")
for m in spots:
    rows.append(f"machine {m} {100 * rng.randint(0, 1000 if big else 8)}")
last = {m: "asha" for m in spots}
while len(rows) < q - 1:
    m = rng.choice(spots)
    x = rng.random()
    if x < 0.03:
        c = rng.choice(cards[:3])
        pins[c] = rng.randint(1000, 9999)
        rows.append(f"card {c} {pins[c]} {rng.randint(0, 1000000 if big else 1500)}")
    elif x < 0.09:
        rows.append(f"fill {m} {100 * rng.randint(1, 1000 if big else 5)}")
    elif x < 0.13:
        rows.append(f"cancel {m}")
    elif x < 0.17:
        rows.append(f"state {m}")
    elif x < 0.2:
        rows.append("calls")
    elif x < 0.25:
        rows.append(rng.choice([f"pin {m} 1000", f"amount {m} 100", f"insert {m} {rng.choice(cards)}"]))
    else:
        # a whole visit, sometimes broken off
        c = rng.choice(cards if rng.random() < 0.2 else cards[:3])
        visit = [f"insert {m} {c}"]
        for _ in range(rng.choice([0, 1, 2, 2, 3] if kind == "pins" else [0, 0, 0, 1, 2, 3])):
            visit.append(f"pin {m} {rng.randint(1000, 9999)}")
        if rng.random() < (0.4 if kind == "pins" else 0.85):
            visit.append(f"pin {m} {pins.get(c, 1234)}")
            for _ in range(rng.randint(1, 3)):
                money = rng.choice([100 * rng.randint(1, 1000 if big else 9), 100 * rng.randint(1, 4), rng.randint(1, 500)])
                visit.append(f"amount {m} {money}")
        if rng.random() < 0.5:
            visit.append(f"cancel {m}")
        rows += visit[: q - 1 - len(rows)]
rows.append("calls")
print(q)
print("\n".join(rows))
