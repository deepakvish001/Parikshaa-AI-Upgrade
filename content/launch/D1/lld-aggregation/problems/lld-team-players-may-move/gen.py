import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
many = kind == "large"
people = ["asha", "bina", "kabir", "dev", "esha", "farid"] + (["p%d" % i for i in range(30)] if many else [])
teams = ["lions", "kites", "rhinos"]
rows = []
for p in people[:-1]:
    rows.append(f"player {p}")
for t in teams[:2]:
    rows.append(f"team {t} {rng.randint(8, 20) if many else rng.randint(1, 3)}")
while len(rows) < q - 1:
    x = rng.random()
    p, t = rng.choice(people), rng.choice(teams)
    if x < 0.02:
        rows.append(f"player {p}")
    elif x < 0.08:
        rows.append(f"team {t} {rng.randint(8, 20) if many else rng.randint(1, 3)}")
    elif x < 0.38:
        rows.append(f"sign {t} {p}")
    elif x < 0.44:
        rows.append(f"release {t} {p}")
    elif x < 0.56:
        rows.append(f"score {p} {rng.randint(1, 100 if many else 5)}")
    elif x < 0.7:
        rows.append(f"where {p}")
    elif x < 0.74:
        rows.append(f"scored {p}")
    elif x < 0.85:
        rows.append(f"players {t}")
    elif x < (0.92 if kind == "ends" else 0.97):
        rows.append(f"goals {t}")
    else:
        rows.append(f"disband {t}")
rows.append("players lions")
print(q)
print("\n".join(rows))
