import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
names = ["api", "bill", "cart", "db", "log", "mail", "page", "user"]
if kind == "few":
    names = ["api", "cart", "db", "page"]
rows = []
while len(rows) < q - 1:
    rows.append("new")
    good = rng.random() < (0.6 if kind != "bad" else 0.15)
    order = names[:]
    rng.shuffle(order)
    life = {}
    for name in order:
        life[name] = rng.choice(["single", "request", "fresh"])
    puts = []
    for i, name in enumerate(order):
        pool = order[:i] if good else names
        if good and life[name] != "request":
            bad = {"request"} if life[name] == "single" else set()
            pool = [x for x in pool if life[x] not in bad]
            if life[name] == "fresh" and rng.random() < 0.6:
                pool = [x for x in pool if life[x] == "single"]
        if good and life[name] == "single":
            pool = [x for x in pool if life[x] == "single"]
        top = min(len(pool), rng.choice([0, 1, 1, 2] if not good else [1, 2, 3]))
        puts.append(" ".join(["put", name, life[name], str(top)] + rng.sample(pool, top)))
    if not good and rng.random() < 0.5:
        puts.pop(rng.randrange(len(puts)))
    rng.shuffle(puts)
    for row in puts:
        rows.append(row)
        if rng.random() < 0.08:
            rows.append("check")
    rows.append("check")
    rows.append("start")
    for _ in range(rng.randint(2, 6)):
        rows.append(f"serve {rng.choice(names)}")
    if rng.random() < 0.3:
        rows.append(f"put {rng.choice(names)} single 0")
        rows.append("start")
        rows.append(f"serve {rng.choice(names)}")
rows = rows[1:q] + ["check"]
rows = rows[-q:]
print(len(rows))
print("\n".join(rows))
