import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
FIELDS = ["plates", "spoons", "cups", "bowls"]
top = 1000 if kind == "large" else 6
rows, size, order, kits = [], {}, [], 0


def fresh(n):
    name = f"r{len(order) + 1}"
    order.append(name)
    size[name] = n
    return name


while len(rows) < q - 1:
    x = rng.random()
    f = rng.choice(FIELDS)
    if x < 0.12 or len(order) < 4:
        rows.append(f"atleast {fresh(1)} {f} {rng.randint(0, top)}")
    elif x < 0.18:
        rows.append(f"atmost {fresh(1)} {f} {rng.randint(top // 2, top)}")
    elif x < 0.26:
        a, b = rng.sample(FIELDS, 2)
        rows.append(f"nofewer {fresh(1)} {a} {b}")
    elif x < 0.38:
        r = rng.choice(order[-10:])
        if size[r] < 59:
            rows.append(f"when {fresh(1 + size[r])} {f} {rng.randint(1, top)} {r}")
    elif x < 0.55:
        got, left = [], 59
        for _ in range(rng.randint(3, 6) if kind != "mix" or rng.random() < 0.7 else rng.randint(0, 2)):
            r = rng.choice(order[-14:])
            if size[r] <= left:
                got.append(r)
                left -= size[r]
        rows.append(" ".join(["every", fresh(1 + sum(size[r] for r in got)), str(len(got))] + got))
        if kind != "shelf" and len(rows) < q - 1:
            rows.append(f"build {order[-1]}")
    elif x < 0.62 and kits < 50:
        kits += 1
        rows.append(f"kit k{kits} " + " ".join(str(rng.randint(0, top)) for _ in range(4)))
    else:
        r = rng.choice(order[-6:])
        y = rng.random()
        if y < 0.4 or not kits:
            rows.append(f"build {r}")
        elif y < 0.6:
            rows.append(f"filter {r}")
        else:
            rows.append(f"{'check' if y < 0.85 else 'lift'} {r} k{rng.randint(max(1, kits - 5), kits)}")
rows.append(f"build {order[-1]}")
print(q)
print("\n".join(rows))
