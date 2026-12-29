import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
names = ["asha", "bina", "chetan", "dev", "esha", "farid"]
if kind == "large":
    names = [f"flat-{i}" for i in range(1, 400)]
rows = []
def start():
    if rng.random() < 0.5:
        return f"seeded {rng.randint(0, 65535)}"
    top = rng.choice([5, 30, 100000])
    return "fixed " + " ".join(str(rng.randint(0, top)) for _ in range(3))
rows.append(start())
while len(rows) < q - 2:
    x = rng.random()
    if x < (0.002 if kind == "large" else 0.06):
        rows.append(start())
    elif x < (0.7 if kind == "large" else 0.42):
        rows.append(f"enter {rng.choice(names)} {rng.randint(1, 100 if kind == 'large' else 4)}")
    elif x < 0.8:
        rows.append("draw")
    elif x < (0.81 if kind == "large" else 0.93):
        rows.append("winners")
    elif kind != "large" or x > 0.99:
        rows.append("asked")
rows += ["winners", "asked"]
print(q)
print("\n".join(rows[:q]))
