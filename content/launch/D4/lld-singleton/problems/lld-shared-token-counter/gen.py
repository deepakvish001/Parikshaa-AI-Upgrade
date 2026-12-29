import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
desks = ["eye", "ear", "skin", "tooth"] if kind != "two" else ["eye", "ear"]
if kind == "large":
    desks = [f"room-{i}" for i in range(60)]
rows = []
while len(rows) < q - 1:
    x = rng.random()
    d = rng.choice(desks)
    if x < 0.08:
        rows.append(f"open {d}")
    elif x < 0.5:
        rows.append(f"call {d}")
    elif x < 0.75:
        rows.append(f"last {d}")
    elif x < 0.9:
        rows.append("given" if kind == "desks" else "kiosk")
    else:
        rows.append("given")
rows.append(f"last {rng.choice(desks)}" if kind == "desks" else "call " + rng.choice(desks))
print(q)
print("\n".join(rows))
