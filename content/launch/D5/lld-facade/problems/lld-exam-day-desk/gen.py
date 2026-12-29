import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
big = kind == "large"
rolls = list(range(1, 1000)) if big else [3, 7, 11, 12, 20, 45, 46, 99]
rng.shuffle(rolls)
rolls = rolls[:60 if big else 8]
rows = []


def day():
    rows.append(f"hall {rng.randint(20, 100) if big else rng.randint(2, 6)}")
    for r in rolls[:-1]:
        if rng.random() < 0.9:
            rows.append(f"student {r} {rng.randint(1, 12)}")


day()
while len(rows) < q - 1:
    x = rng.random()
    r, d = rng.choice(rolls), rng.choice("ab")
    if x < 0.02 and len(rows) < q - 70:
        day()
    elif x < 0.05:
        rows.append(f"student {r} {rng.randint(1, 12)}")
    elif x < 0.15:
        rows.append(f"owes {r} {rng.choice([0, 0, 0, 1, 250])}")
    elif x < 0.22:
        rows.append(f"office {r}")
    elif x < 0.45:
        rows.append(f"arrive {d} {r}")
    elif x < 0.65:
        rows.append(f"group {d} " + " ".join(map(str, rng.sample(rolls, rng.randint(1, 4)))))
    elif x < 0.95:
        rows.append(f"leave {d} {r}")
    else:
        rows.append("free")
rows.append("free")
print(len(rows))
print("\n".join(rows))
