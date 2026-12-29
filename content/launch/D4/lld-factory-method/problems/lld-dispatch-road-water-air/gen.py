import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
ways = ["road", "water", "air", "drone"]
if kind == "drone":
    ways = ["drone", "drone", "drone", "air"]
sizes = {"road": 1000, "water": 3000, "air": 400, "drone": 500}
rows = []
while len(rows) < q - 2:
    x = rng.random()
    way = rng.choice(ways)
    if x < 0.6:
        y = rng.random()
        if y < 0.15:
            kg = 0
        elif y < 0.5:
            kg = min(10000, max(0, sizes[way] * rng.randint(1, 3) + rng.randint(-1, 1)))
        else:
            kg = rng.randint(1, 4000 if kind == "large" else 1500)
        rows.append(f"send {way} {kg} {rng.randint(1, 1000 if kind == 'large' else 40)}")
    elif x < 0.75:
        rows.append("log")
    else:
        rows.append(f"{rng.choice(['orders', 'spent'])} {way}")
rows += ["log", "spent air"]
print(q)
print("\n".join(rows))
