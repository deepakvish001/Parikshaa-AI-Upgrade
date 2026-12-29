import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
big = 1000 if kind == "large" else 12
top = 5000 if kind == "large" else 20
rows, tariffs, meters = [], [], []


def tariff():
    name = f"t{len(tariffs) + 1}"
    k = rng.choice(["solar", "solar", "slab"] if kind == "own" else ["slab", "slab", "flat", "night", "solar"])
    n = 3 if k == "slab" else 2
    rows.append(f"{k} {name} " + " ".join(str(rng.randint(1, top)) for _ in range(n)))
    tariffs.append(name)


def meter():
    name = f"{rng.choice(['home', 'shop', 'hostel', 'pump'])}{len(meters) + 1}"
    rows.append(f"meter {name} {rng.choice(tariffs)}")
    meters.append(name)


tariff()
meter()
while len(rows) < q - 1:
    x = rng.random()
    if x < 0.06 and len(tariffs) < 60:
        tariff()
    elif x < 0.12 and len(meters) < 60:
        meter()
    elif x < 0.5:
        rows.append(f"use {rng.choice(meters[-5:])} {rng.randint(0, big)} {rng.randint(0, big)}")
    elif x < 0.68:
        rows.append(f"switch {rng.choice(meters[-5:])} {rng.choice(tariffs[-4:])}")
    else:
        rows.append(f"due {rng.choice(meters[-5:])}")
rows.append(f"due {meters[-1]}")
print(q)
print("\n".join(rows))
