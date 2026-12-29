import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
AREAS = ["Adyar", "Guindy", "Mylapore", "Porur", "T. Nagar"]
SKILLS = ["door", "motor", "panel", "rope"]
NAMES = ["Arul", "Bhavna", "Charles", "Devi", "Émile", "Farida", "Ganesh", "Hari", "Indu", "Joseph", "Kala", "Latha"]


def clock(x):
    return "%02d:%02d" % (x // 60, x % 60)


print(t)
for _ in range(t):
    areas = rng.sample(AREAS, rng.randint(1, 5))
    step = 5 if kind != "tie" else 10
    travel = {a: {} for a in areas}
    for i, a in enumerate(areas):
        for b in areas[i:]:
            travel[a][b] = travel[b][a] = rng.choice([0, 5]) if a == b else rng.choice([1, 2, 3, 4, 6]) * step
    big = n >= 40
    mechanics = []
    for name in rng.sample(NAMES, rng.randint(6, 12) if big else rng.choice([0, 1, 1, 2, 2, 3])):
        a = rng.choice([480, 540] if kind == "tie" else [480, 540, 555, 600])
        mechanics.append({"name": name, "base": rng.choice(areas), "skills": sorted(rng.sample(SKILLS[:3 if rng.random() < 0.9 else 4], rng.randint(1, 3))), "from": clock(a), "to": clock(a + (rng.choice([540, 600]) if big else rng.choice([120, 180, 240, 300, 420])))})
    calls = []
    for i in rng.sample(range(10, 100), rng.randint(0 if not big else n, n)):
        a = rng.choice([480, 540, 600, 610, 660, 720, 780, 840])
        calls.append({"id": "L-%d" % i, "area": rng.choice(areas), "skill": rng.choice(SKILLS[:3] if rng.random() < 0.95 else SKILLS), "minutes": rng.choice([5, 20, 30, 45, 60, 90, 120] if kind != "tie" else [30, 60]), "from": clock(a), "to": clock(a + (rng.choice([0, 15, 30, 60]) if kind == "tight" else rng.choice([0, 30, 60, 120, 240]))), "stuck": rng.random() < 0.25})
    print(json.dumps({"calls": calls, "mechanics": mechanics, "travel": travel}))
