import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
pool = ["power", "disk", "net", "screen", "sound", "print", "chat", "game"]
if kind == "large":
    pool = [f"p{i}" for i in range(120)]
rows = []
def fresh():
    order = pool[:]
    rng.shuffle(order)
    return order
def plugin(name):
    at = pool.index(name)
    below = pool[max(0, at - 8):at] if kind != "circle" or rng.random() < 0.6 else pool
    needs = rng.sample(below, min(len(below), rng.randint(0, 3)))
    if rng.random() < 0.04:
        needs.append("ghost")
    fails = rng.randint(1, 2) if rng.random() < (0.3 if kind == "fail" else 0.12) else 0
    return " ".join(["add", name, str(fails), str(len(needs)), *needs])
order = fresh()
while len(rows) < q - 3:
    x = rng.random()
    if order and x < 0.55:
        rows.append(plugin(order.pop()))
    elif x < 0.58:
        rows.append(plugin(rng.choice(pool)))
    elif x < 0.61 and kind != "large" and not order:
        rows.append("new")
        order = fresh()
    elif x < 0.75:
        rows.append("start")
    elif x < 0.85:
        rows.append(f"stop {rng.choice(pool[:4] if kind != 'large' else pool)}")
    elif x < 0.87:
        rows.append("stopall")
    elif x < 0.95:
        rows.append(f"state {rng.choice(pool + ['ghost'])}")
    else:
        rows.append("running")
rows += ["start", "running", "stopall"]
print(q)
print("\n".join(rows))
