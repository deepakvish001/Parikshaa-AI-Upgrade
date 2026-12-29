import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
NAMES = ["Asha Rao", "Usha Rao", "Zo\u00eb D'Souza", "Ravi Kale", "S. Rao"]
WEIGHTS = {"mix": [3, 5, 3, 4, 4, 3], "deep": [3, 3, 2, 7, 4, 2], "undo": [2, 5, 2, 5, 4, 6]}[kind]
print(t)
for _ in range(t):
    ops, numbers, merges, notes = [], [], 0, 0
    into = {}
    count = rng.randint(1, n) if n < 100 else n
    pool = rng.sample(range(1, 10000), count + 2)

    def top(x):
        while into.get(x) is not None:
            x = into[x]
        return x

    links = []
    while len(ops) < count:
        what = rng.choices(["add", "visit", "set", "merge", "show", "undo"], WEIGHTS)[0]
        if len(numbers) < 2 or what == "add" and len(numbers) < 4 + n // 6:
            x = pool.pop()
            numbers.append(x)
            into[x] = None
            ops.append(["add", x, {"name": rng.choice(NAMES + [None]), "phone": rng.choice([None, None, "98%08d" % rng.randint(0, 99999999)]), "power": rng.choice([None, "-1.50", "+2.00", "-0.75"])}])
        elif what in ("visit", "add"):
            notes += 1
            ops.append(["visit", rng.choice(numbers), rng.choice(["checked", "glasses", "drops"]) + " " + str(notes)])
        elif what == "set":
            field = rng.choice(["name", "phone", "power"])
            ops.append(["set", rng.choice(numbers), field, {"name": rng.choice(NAMES), "phone": "97%08d" % rng.randint(0, 99999999), "power": rng.choice(["-2.00", "+1.25"])}[field]])
        elif what == "merge":
            a, b = rng.choice(numbers), rng.choice(numbers)
            if kind == "deep" and rng.random() < 0.7:
                free = [x for x in numbers if into[x] is None]
                if len(free) > 1:
                    a, b = rng.sample(free, 2)
            ops.append(["merge", a, b])
            if top(a) != top(b):
                a, b = top(a), top(b)
                into[b] = a
                links.append(b)
        elif what == "undo":
            m = rng.randint(1, max(1, len(links))) if rng.random() < 0.9 else rng.randint(0, len(links) + 2)
            ops.append(["undo", m])
            if 1 <= m <= len(links) and links[m - 1] is not None:
                into[links[m - 1]] = None
                links[m - 1] = None
        else:
            ops.append(["show", rng.choice(numbers)])
    for x in numbers[:max(0, 300 - len(ops))][:6]:
        ops.append(["show", x])
    print(json.dumps({"ops": ops}))
