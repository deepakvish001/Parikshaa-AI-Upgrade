import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
top = 100000 if kind == "large" else 120
rows, cards, fleets = [], [], []
def make(fleet):
    name = f"d{len(cards) + len(fleets) + 1}"
    if fleet:
        fleets.append(name)
        rows.append(f"fleet {name} {rng.randint(0, top * 2 if kind != 'large' else top)}")
    else:
        cards.append(name)
        rows.append(f"driver {name} {rng.randint(0, top)} {rng.randint(0, top)}")
make(False)
make(True)
while len(rows) < q - 2:
    x = rng.random()
    if x < 0.18:
        make(rng.random() < (0.6 if kind == "fleet" else 0.25))
    elif x < 0.75:
        pool = fleets if kind == "fleet" and rng.random() < 0.7 else (cards + fleets)[-4:]
        rows.append(f"fee {rng.choice(pool)} {rng.randint(1, max(1, top * 3 // 4 if kind == 'tight' else top // 3))}")
    elif x < 0.87:
        rows.append(f"left {rng.choice((cards + fleets)[-4:])}")
    elif x < 0.92:
        rows.append(f"asked {rng.choice(fleets)}")
    else:
        rows.append(rng.choice(["collected", "refused"]))
rows += ["collected", "refused"]
print(len(rows))
print("\n".join(rows))
