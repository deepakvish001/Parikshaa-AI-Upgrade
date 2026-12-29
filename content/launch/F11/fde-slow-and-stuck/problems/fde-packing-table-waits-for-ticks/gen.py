import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
first = ["Ramesh", "Sunita", "Imran", "José", "Zoya", "Hardeep", "Meena", "Tenzin", "Fatima", "Om"]
last = ["Gupta", "Rathore", "Khan", "D'Souza", "Nair", "Bora", "Sahu", "Gill"]
towns = ["Kota", "Jaipur", "Surat", "Panjim", "Leh", "Ajmer"]
print(t)
for _ in range(t):
    size = n if kind in ("last", "full") else rng.randint(0, n)
    if kind == "full" or kind == "last":
        pool = [["Guest " + str(i), rng.choice(towns)] for i in range(size)]
        guests = pool[:]
        if kind == "full":
            guests = [rng.choice(pool) for _ in range(size)]
    else:
        wide = 3 if kind in ("twins", "smudged") else 12
        pool = [[rng.choice(first) + " " + rng.choice(last), rng.choice(towns)] for _ in range(wide)]
        if rng.random() < 0.5:
            pool.append([pool[0][0], rng.choice(towns)])
        guests = [rng.choice(pool) for _ in range(size)]
    low = [(a.casefold(), b.casefold()) for a, b in guests]
    where, free, ticked, events = {}, [True] * size, [], []
    for i, k in enumerate(low):
        where.setdefault(k, []).append(i)
    order = list(range(size))
    if kind == "last":
        order.reverse()
    else:
        rng.shuffle(order)
    for i in order:
        name, town = guests[i]
        if ticked and kind != "last" and rng.random() < (0.45 if kind == "smudged" else 0.12):
            out = ticked.pop(rng.randrange(len(ticked)))
            free[out] = True
            events.append(out)
        if rng.random() < 0.1 and kind != "last":
            name, town = rng.choice(["Nobody Here", name]), rng.choice(towns)
        style = rng.randint(0, 3)
        events.append([name.upper() if style == 1 else name, town.upper() if style == 2 else town])
        for j in where.get((name.casefold(), town.casefold()), []):
            if free[j]:
                free[j] = False
                ticked.append(j)
                break
    print(json.dumps({"guests": guests, "events": events[:12000]}))
