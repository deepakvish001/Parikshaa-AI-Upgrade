import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
people = ["meera", "ravi", "tara"]
rows, runs = [], 0
fresh = 0
sent = []


def desk():
    global sent
    rows.append(f"desk {rng.randint(3, 14) if kind != 'large' else rng.randint(1000, 100000)}")
    sent = []


desk()
while len(rows) < q - 1:
    x = rng.random()
    if sent and rng.random() < 0.5:
        k, p, c = rng.choice(sent[-6:])
        if rng.random() < 0.2:
            p = rng.choice(people)
        if rng.random() < 0.1:
            c = rng.randint(1, 4)
    else:
        fresh += 1
        k, p, c = f"k{fresh}", rng.choice(people), rng.randint(1, 100 if kind == "large" else 4)
        sent.append((k, p, c))
    if x < (0.3 if kind in ("again", "each") else 0.04) and runs < 10:
        runs += 1
        if rng.random() < (0.85 if kind == "again" else 0.15 if kind == "each" else 0.5):
            rows.append(f"again {k} {p} {c} {rng.randint(2, 6)}")
        else:
            rows.append(f"each {rng.randint(1, 3)} {rng.randint(2, 6)}")
    elif x < 0.68:
        rows.append(f"book {k} {p} {c}")
    elif x < 0.8:
        rows.append("left")
    elif x < 0.86:
        rows.append("refuse " + rng.choice(people))
    elif x < 0.94:
        rows.append("accept " + rng.choice(people))
    elif x < (0.99 if kind != "large" else 0.942):
        desk()
rows.append("left")
print(q)
print("\n".join(rows))
