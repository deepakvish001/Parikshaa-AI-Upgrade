import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
rows, ids, teams, up, kids = [], [], [], {}, {}
big = kind == "large"

def tall(x):
    return (x in teams) + max([tall(k) for k in kids.get(x, [])] or [0])

def make(k):
    key = k[0] + str(len(ids) + 1)
    ids.append(key)
    if k == "team":
        teams.append(key)
        budget = rng.randint(10 ** 7, 10 ** 8) if big else rng.choice([rng.randint(200, 900), rng.randint(900, 6000)])
        rows.append(f"team {key} {budget}")
    elif k == "person":
        pay = rng.randint(1000, 500000) if big else rng.randint(5, 150)
        rows.append(f"person {key} {pay} {pay * rng.choice([2, 2, 3, 3, 10] if big else [1, 2, 3, 5]) // 1 if pay * 10 <= 1000000 else 1000000}")
    else:
        rows.append(f"agency {key} {rng.randint(1, 50 if big else 4)} {rng.randint(1000, 5000) if big else rng.randint(20, 99)}")
    return key

def put(a, b):
    c, deep = b, 1
    while c in up:
        c, deep = up[c], deep + 1
    if a in up or c == a or deep + tall(a) > 20:
        return
    rows.append(f"add {a} {b}")
    up[a] = b
    kids.setdefault(b, []).append(a)

for i in range(4):
    make("team")
if kind == "deep":
    for i in range(3):
        put(teams[i + 1], teams[i])
while len(rows) < q - 2:
    x = rng.random()
    if x < 0.4:
        a = make(rng.choice(["person", "person", "person", "agency", "team"]))
        if rng.random() < 0.9:
            put(a, rng.choice(teams))
    elif x < 0.5:
        put(rng.choice(teams), rng.choice(teams))
    else:
        t = rng.choice(teams[:4]) if rng.random() < 0.8 else rng.choice(ids)
        p = rng.randint(1, 10) if rng.random() < 0.8 else rng.randint(1, 50)
        rows.append(rng.choice([f"raise {t} {p}", f"raise {t} {p}", f"can {t} {p}", f"more {t} {p}", f"cost {t}"]))
rows.append(f"raise {teams[0]} 7")
rows.append(f"cost {teams[0]}")
print(len(rows))
print("\n".join(rows))
