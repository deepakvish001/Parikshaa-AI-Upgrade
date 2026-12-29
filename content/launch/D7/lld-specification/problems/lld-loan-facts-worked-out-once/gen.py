import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
top = 1000000 if kind == "large" else 3
limit = 100 if kind in ("large", "deep") else 25
GIVEN = ["income", "land", "age", "loans", "cows"]
defined = {"a": [], "b": []}
rows, now = [], "a"


def some():
    mine = defined[now]
    if mine and rng.random() < (0.85 if kind == "deep" else 0.6):
        return rng.choice(mine[-6:])
    return rng.choice(GIVEN)


while len(rows) < q - 1:
    x = rng.random()
    mine = defined[now]
    if x < 0.04:
        now = rng.choice("ab")
        rows.append(f"use {now}")
    elif (x < 0.35 or len(mine) < 3) and len(mine) < limit:
        name = f"f{len(mine) + 1}"
        y = rng.random()
        if y < 0.3:
            k = rng.choice([1, 2, 2, 3, 3, 4, 6]) if rng.random() < 0.95 else 0
            row = " ".join(["alltrue", name, str(k)] + [some() for _ in range(k)])
        elif y < 0.5:
            k = rng.choice([1, 2, 2, 3])
            row = " ".join(["sum", name, str(k)] + [some() for _ in range(k)])
        elif y < 0.65:
            row = f"least {name} {some()} {rng.randint(1, top)}"
        else:
            row = f"pick {name} {rng.choice(GIVEN) if rng.random() < 0.6 else some()} {some()} {some()}"
        mine.append(name)
        rows.append(row)
    elif x < 0.65:
        rows.append(f"give {rng.choice(GIVEN)} {rng.choice([0, 0, rng.randint(1, top), rng.randint(1, top)])}")
    else:
        rows.append(f"get {rng.choice(mine[-8:]) if rng.random() < 0.95 else rng.choice(GIVEN)}")
rows.append("get " + (defined[now] or GIVEN)[-1])
print(q)
print("\n".join(rows))
