import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
steps = {"mix": [1, 5, 10, 11, 15, 16, 30, 60, 61], "pay": [1, 5, 9, 10, 11, 30, 50], "days": [60, 700, 1440, 1441, 1380, 11, 5000]}[kind]
rows = ["enter " + rng.choice(["gate", "tower"])]
made = 1
while len(rows) < q - 1:
    x = rng.random()
    if x < 0.36:
        rows.append(f"tick {rng.choice(['gate', 'tower'])} {rng.choice(steps)}")
    elif x < 0.44:
        rows.append("enter " + rng.choice(["gate", "tower"]))
        made += 1
    else:
        t = rng.randint(max(1, made - 3), made)
        rows.append(rng.choice(["fee", "fee", "pay", "pay", "leave"] if kind != "days" else ["fee", "fee", "pay"]) + f" {t}")
rows.append(f"fee {made}")
print(q)
print("\n".join(rows))
