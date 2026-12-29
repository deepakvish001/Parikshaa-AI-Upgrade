import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
NAMES = ["Ram Singh", "Kamla Devi", "Ravi Singh", "Zo\u00eb Singh", "Pinky", "Ram Singh Yadav"]


def wrote(name):
    name = rng.choice([name, name, name.lower(), name.upper()])
    return rng.choice(["", "", " "]) + name.replace(" ", rng.choice([" ", " ", "  "])) + rng.choice(["", "", " "])


print(t)
for _ in range(t):
    names = rng.sample(NAMES, rng.randint(1, 2 if kind == "namesake" else 4))
    years = {x: rng.sample(range(1935, 2020), rng.randint(2, 3) if kind == "namesake" else rng.choice([1, 1, 2])) for x in names}
    count = rng.randint(1, n)
    ids = rng.sample(range(1, 99999), count)
    lost = {"unknown": 0.7, "namesake": 0.3}.get(kind, 0.35)
    records = []
    for i in ids:
        x = rng.choice(names)
        records.append({"id": i, "name": wrote(x), "born": None if rng.random() < lost else rng.choice(years[x])})
    print(json.dumps({"records": records}).replace("  ", " \\u0020"))
