import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
names = ["db", "log", "clock", "user", "cart", "mail", "page", "menu"]
if kind == "few":
    names = ["db", "user", "cart", "page"]
requests = ["r1", "r2", "r3"]
rows = []


def fill():
    life = {}
    for name in names:
        kindly = rng.choice(["single", "request", "request", "fresh"])
        pool = [x for x in life if kindly != "single" or life[x] == "single"]
        needs = rng.sample(pool, min(len(pool), rng.choice([0, 1, 2] if kind != "deep" else [1, 2, 3])))
        life[name] = kindly
        rows.append(" ".join(["put", name, kindly, str(len(needs))] + needs))


fill()
opened = []
while len(rows) < q:
    x = rng.random()
    if not opened or x < 0.1:
        r = rng.choice(requests)
        rows.append(f"open {r}")
        opened.append(r)
    elif x < 0.82:
        rows.append(f"get {rng.choice(opened)} {rng.choice(names)}")
    elif x < 0.985 or q - len(rows) < 15:
        rows.append(f"close {rng.choice(opened)}")
    else:
        rows.append("new")
        fill()
        opened = []
rows = rows[:q - 1]
rows.append(f"close {opened[-1]}" if opened and rows[-1] != "new" else "open r1")
print(q)
print("\n".join(rows))
