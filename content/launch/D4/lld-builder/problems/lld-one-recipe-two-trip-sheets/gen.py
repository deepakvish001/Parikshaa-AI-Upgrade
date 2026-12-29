import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
cities = ["goa", "surat", "mumbai", "nashik", "hampi"]
top = 20 if kind == "long" else 4
rows, n = [], 0


def km():
    return rng.choice([300, 301, rng.randint(1, 299), rng.randint(302, 2000)])


while len(rows) < q - 1:
    x = rng.random()
    if x < 0.05:
        rows.append(f"home {rng.choice(['pune', 'indore', 'bhopal'])}")
    elif x < 0.45 and n < top:
        rows.append(f"stop {rng.choice(cities)} {km()} {rng.choice([0, 0, 1, 2, 3, rng.randint(0, 10)])}")
        n += 1
    elif x < (0.47 if kind == "long" else 0.6):
        rows.append("clear")
        n = 0
    else:
        name = rng.choice(["text", "cost", "calls", "both", "twice"] if kind != "own" else ["calls", "both", "cost", "calls"])
        prices = f" {rng.randint(0, 50)} {rng.randint(0, 5000)} {rng.randint(0, 1000)}" if name in ("cost", "both") else ""
        rows.append(f"{name} {km()}{prices}")
rows.append("calls 301")
print(q)
print("\n".join(rows))
