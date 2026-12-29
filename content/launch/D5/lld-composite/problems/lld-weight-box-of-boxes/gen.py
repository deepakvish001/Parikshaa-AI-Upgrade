import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
top = 10000 if kind == "large" else 50
rows, up, kids, boxes, bottles, names = [], {}, {}, [], [], []

def level(b):
    k = 1
    while b in up:
        b = up[b]
        k += 1
    return k

def tall(x):
    return (1 if x in boxes_set else 0) + max([tall(k) for k in kids.get(x, [])] or [0])

def root(b):
    while b in up:
        b = up[b]
    return b

boxes_set = set()
while len(rows) < q - 1:
    x = rng.random()
    if x < 0.4 or not boxes:
        k = rng.choice(["item", "box", "box", "bottle"])
        name = k[0:2] + str(len(names) + 1)
        names.append(name)
        rows.append(f"{k} {name} {rng.randint(1, top)}")
        if k == "box":
            boxes.append(name)
            boxes_set.add(name)
        if k == "bottle":
            bottles.append(name)
        if len(rows) < q - 1 and kind == "deep" and k == "box" and len(boxes) > 1 and level(boxes[-2]) < 50:
            up[name] = boxes[-2]
            kids.setdefault(boxes[-2], []).append(name)
            rows.append(f"put {name} {boxes[-2]}")
    elif x < 0.7:
        a, b = rng.choice(names), rng.choice(boxes)
        if a in up or root(b) == a or level(b) + tall(a) > 50:
            continue
        up[a] = b
        kids.setdefault(b, []).append(a)
        rows.append(f"put {a} {b}")
    elif x < 0.8 and bottles:
        rows.append(f"pour {rng.choice(bottles)} {rng.randint(1, top)}")
    else:
        rows.append(f"weight {rng.choice([boxes[0], rng.choice(boxes), rng.choice(names)])}")
rows.append(f"weight {boxes[0] if boxes else names[0]}")
print(len(rows))
print("\n".join(rows))
