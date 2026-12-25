import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
trains = [12001, 12002] if kind != "wide" else [rng.randint(1, 99999) for _ in range(20)]
coaches = {"one": ["S1"], "mix": ["S1", "B2", "A1"], "wide": ["S1", "S2", "B2", "H1", "GEN"], "digits": ["S1", "S11", "S"]}[kind]
berths = {"one": [1, 2, 3], "mix": [1, 2, 11], "wide": list(range(1, 81)), "digits": [1, 11]}[kind]
names = ["asha", "ravi", "meena", "john", "farah", "kiran"]
print(q)
for _ in range(q):
    op = rng.choices(["book", "who", "cancel", "count", "raw", "show"], [6, 3, 3, 2, 1, 1])[0]
    if op == "count":
        print(op)
        continue
    coach = "".join(c.lower() if rng.random() < 0.5 else c for c in rng.choice(coaches))
    row = [op, rng.choice(trains), coach, rng.choice(berths)]
    if op == "book":
        row.append(rng.choice(names))
    print(*row)
