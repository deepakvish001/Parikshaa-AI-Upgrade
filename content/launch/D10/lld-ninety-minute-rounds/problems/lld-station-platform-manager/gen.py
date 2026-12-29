import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
rows = []
trains = []
turn = 0
span = 900 if kind == "large" else 70
def start():
    rows.append(f"station {rng.randint(0, 8)}")
    rows.append(rng.choice(["speaker hall", "screen gate"]))
    rows.append("platform p1 12")
    rows.append(f"platform p2 {rng.choice([12, 20])}")
    if rng.random() < 0.6:
        rows.append(rng.choice(["speaker yard", "screen desk"]))
    trains.clear()
start()
while len(rows) < q - 4:
    x = rng.random()
    if x < 0.32 or not trains:
        if trains and rng.random() < 0.08:
            t = rng.choice(trains)
        else:
            turn += 1
            t = f"t{turn}"
            trains.append(t)
        a = rng.randint(0, span)
        rows.append(f"plan {t} {rng.choice([8, 10, 12, 16, 24] if rng.random() < 0.5 else [8, 10])} {a} {a + rng.randint(1, 25)}")
    elif x < (0.68 if kind == "late" else 0.52):
        rows.append(f"delay {rng.choice(trains[-8:])} {rng.randint(1, 20)}")
    elif x < 0.76:
        t = rng.choice(trains)
        rows.append(f"cancel {t}")
        if rng.random() < 0.9:
            trains.remove(t)
    elif x < 0.82:
        rows.append(f"where {rng.choice(trains + ['t0'])}")
    elif x < 0.90:
        rows.append(f"board p{rng.randint(1, 3)}")
    elif x < 0.97:
        a = rng.randint(0, span)
        rows.append(f"conflicts p{rng.randint(1, 3)} {a} {a + rng.randint(1, 30)}")
    elif x < 0.99:
        rows.append(f"platform p{rng.randint(1, 4)} {rng.choice([10, 20, 24])}")
    elif len(rows) > 40 and len(rows) < q - 20:
        start()
for p in ("p1", "p2", "p3"):
    rows.append(f"board {p}")
print(len(rows))
print("\n".join(rows))
