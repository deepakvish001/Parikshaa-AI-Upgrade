import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
ids = ["s", "t", "u"]
folders = ["docs", "home", "bills"] if kind != "many" else ["docs"] + [f"f-{i}" for i in range(12)]
names = ["list", "note"] if kind != "many" else [f"n{i}" for i in range(40)]
words = ["tea", "rice", "bus", "fee", "exam", "7", "12"]


def some():
    return " ".join(rng.choice(words) for _ in range(rng.randint(1, 4)))


def where():
    return rng.choice(folders) + "/" + rng.choice(names) + rng.choice(["", "", "-2", "-2", "-3"])


known = []
rows = []
while len(rows) < q - 1:
    x = rng.random()
    if not known or x < 0.1:
        i = rng.choice(ids)
        tail = rng.choice(["", " F", " F keep", " F keep", " F replace"]) if kind != "plain" else rng.choice(["", " F", " F keep"])
        rows.append(f"saver {i}" + tail.replace("F", rng.choice(folders)))
        known = sorted(set(known) | {i})
    elif x < 0.55:
        rows.append(f"save {rng.choice(known)} {rng.choice(names)} {some()}")
    elif x < 0.65:
        rows.append(f"put {where()} {some()}")
    elif x < 0.78:
        rows.append(f"delete {where()}")
    elif x < 0.95:
        rows.append(f"read {where()}")
    else:
        rows.append("writes")
rows.append("writes")
print(q)
print("\n".join(rows))
