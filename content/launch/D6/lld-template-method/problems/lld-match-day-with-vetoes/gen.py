import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
teams = ["kites", "lions", "foxes", "bears"]
rows = []
while len(rows) < q - 2:
    x = rng.random()
    if x < 0.22:
        k = rng.choice({"mix": ["league", "knockout", "limit", "gate"], "limit": ["limit"], "gate": ["gate", "knockout"]}[kind])
        if k == "limit":
            k += f" {rng.randint(0, 5) if rng.random() < 0.5 else 5} {rng.randint(1, 5)}"
        elif k == "gate":
            k += " " + rng.choice(teams)
        rows.append("kind " + k)
    elif x < 0.7:
        home, away = rng.sample(teams, 2)
        k = rng.randint(1, 4)
        top = 50 if q > 1000 and rng.random() < 0.3 else 2
        rows.append(f"play {home} {away} {k} " + " ".join(str(rng.randint(0, top)) for _ in range(2 * k)))
    elif x < 0.9:
        rows.append("points " + rng.choice(teams))
    else:
        rows.append("told")
rows += ["told", "points kites"]
print(len(rows))
print("\n".join(rows))
