import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
brides = ["Asha", "Zoya", "Renée", "Lakshmi", "Meena", "Fatima"]
grooms = ["Ravi", "Imran", "José", "Hardeep", "Om", "Tenzin"]


def words():
    return rng.choice(brides) + " weds " + rng.choice(grooms)


print(t)
for _ in range(t):
    size = rng.randint(1, min(10, max(1, n // 2)))
    rows = {str(700 + i): {"design": "K" + str(rng.randint(1, 4)), "words": words(), "advance": 500 * rng.randint(0, 20), "proof": ""} for i in range(size)}
    make = [rng.choice(sorted(rows)) for _ in range(rng.randint(1, min(10, n)))]
    takes = [rng.randint(1, 60 if kind == "slow" else 9) for _ in range(rng.randint(1, 4))]
    end = sum(takes) * len(make) // len(takes) + 5
    counter = []
    for at in sorted(rng.randint(1, end) for _ in range(rng.randint(0 if kind == "mix" else 1, n))):
        no = rng.choice(make)
        x = rng.random()
        if kind == "busy" and x < 0.75:
            change = {"words": words()} if x < 0.5 else {"design": "K" + str(rng.randint(1, 4))}
        elif kind == "money" and x < 0.85:
            change = {"advance": 500 * rng.randint(1, 40)}
        elif x < 0.25:
            change = {"words": words(), "advance": 500 * rng.randint(1, 40)}
        elif x < 0.35:
            change = {"design": "K" + str(rng.randint(1, 4))}
        elif x < (0.7 if kind == "cancel" else 0.45):
            change = None
        else:
            change = {"advance": 500 * rng.randint(1, 40)}
        counter.append([at, no, change])
    print(json.dumps({"tries": rng.randint(1, 3 if kind == "busy" else 5), "rows": rows, "make": make, "takes": takes, "counter": counter}))
