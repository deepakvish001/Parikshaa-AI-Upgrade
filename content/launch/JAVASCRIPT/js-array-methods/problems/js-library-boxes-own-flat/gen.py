import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, size, kind = A[1], A[2], A[3]


def value():
    if rng.random() < 0.2:
        return "".join(rng.choice("abc") for _ in range(rng.randint(1, 3)))
    return str(rng.choice([0, 5, 7, 35, -14, -10, -3, 1, 2, 3, 4, rng.randint(-999, 999)]))


def box(budget, level):
    items = []
    while budget[0] > 0 and len(items) < 8 and (level == 0 or rng.random() < 0.75):
        budget[0] -= 1
        r = rng.random()
        if r < (0.5 if kind == "boxes" else 0.3) and level < 6:
            items.append(box(budget, level + 1))
        elif r > (0.55 if kind == "holes" else 0.82):
            items.append("_")
        else:
            items.append(value())
    return "[" + ",".join(items) + "]"


out = [str(q)]
for t in range(q):
    if kind == "deep":
        levels = 999 if t == 0 else rng.randint(1, 30)
        text = "[" * levels + value() + (",[" + value() + "]]") + "]" * (levels - 1)
    else:
        text = box([rng.randint(0, size)], 0)
    if kind == "map" or (kind == "mix" and rng.random() < 0.3):
        out.append(f"map {text}")
        continue
    d = rng.choice(["-", "inf", "0", "1", "2", "3", "-1", "-5", "1000"])
    if kind == "deep":
        d = "inf" if t == 0 else rng.choice(["-", "inf", "2", str(rng.randint(3, 40))])
    out.append(f"flat {d} {text}")
print("\n".join(out))
