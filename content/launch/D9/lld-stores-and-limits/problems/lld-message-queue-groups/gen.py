import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
big = kind == "large"
topics = ["orders", "mail"] if kind != "groups" else ["orders"]
groups = ["shop", "kitchen", "audit"] if kind == "groups" else ["shop", "kitchen"]
rows = []


def new():
    global ids, now, out
    ids, now, out = 0, 0, []
    rows.append(f"new {rng.randint(1, 5 if big else 3)} {rng.choice(['same', 'double'])} {rng.randint(1, 40 if big else 4)}")
    for t in topics:
        for g in groups:
            if rng.random() < 0.75:
                rows.append(f"sub {t} {g}")


new()
while len(rows) < q:
    x = rng.random()
    t, g = rng.choice(topics), rng.choice(groups)
    now += rng.choice([0, 0, 1, 1, 2, 4])
    if x < (0.002 if big else 0.015) and len(rows) < q - 8:
        new()
    elif x < 0.22:
        ids += 1
        rows.append(f"pub {t} {rng.choice(['tea', 'rice', 'dal', 'roti'])}{rng.randint(1, 9)}")
    elif x < 0.55:
        rows.append(f"poll {t} {g} {now}")
    elif x < 0.92:
        id = rng.randint(max(1, ids - 5), max(1, ids))
        many = 0.8 if kind == "fails" else 0.55
        rows.append(f"fail {t} {g} {id} {now}" if rng.random() < many else f"ack {t} {g} {id}")
    elif x < 0.95:
        rows.append(f"sub {t} {g}")
    else:
        rows.append(f"pending {t} {g}")
rows = rows[:q]
print(q)
print("\n".join(rows))
