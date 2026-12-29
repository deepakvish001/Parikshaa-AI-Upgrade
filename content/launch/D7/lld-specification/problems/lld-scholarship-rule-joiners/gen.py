import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
rows, size, order, joined = [], {}, [], []
top = 1000000 if kind == "large" else 9


def fresh():
    name = f"r{len(order) + 1}"
    order.append(name)
    return name


def parts():
    k = rng.choice([0, 1, 2, 2, 3, 3, 4]) if kind != "wide" else rng.randint(3, 6)
    pool = order[-12:] if rng.random() < 0.7 else order
    got, left = [], 190
    for _ in range(k):
        r = rng.choice(pool)
        if size[r] <= left:
            got.append(r)
            left -= size[r]
    return got


while len(rows) < q - 1:
    x = rng.random()
    if x < 0.2 or len(order) < 3:
        f = rng.choice(["marks", "income", "distance"])
        word = "below" if rng.random() < 0.65 else "least"
        name = fresh()
        size[name] = 1
        rows.append(f"{word} {name} {f} {rng.randint(0, top)}")
    elif x < 0.42:
        got = parts()
        name = fresh()
        size[name] = 1 + sum(size[r] for r in got)
        joined.append(name)
        rows.append(" ".join([rng.choice(["all", "any"]), name, str(len(got))] + got))
    elif x < 0.5:
        r = rng.choice(order[-12:])
        if size[r] < 190:
            name = fresh()
            size[name] = 1 + size[r]
            rows.append(f"not {name} {r}")
    elif x < 0.6 and joined and kind != "calm":
        name = rng.choice(joined[-5:])
        at = order.index(name)
        if at > 0:
            rows.append(f"more {name} {order[rng.randrange(at)]}")
            if len(rows) < q - 1:
                rows.append(f"check {name}")
    elif x < 0.72:
        rows.append(f"student {rng.randint(0, top)} {rng.randint(0, top)} {rng.randint(0, top)}")
    else:
        rows.append(f"check {rng.choice(order[-8:])}")
rows.append(f"check {order[-1]}")
print(q)
print("\n".join(rows))
