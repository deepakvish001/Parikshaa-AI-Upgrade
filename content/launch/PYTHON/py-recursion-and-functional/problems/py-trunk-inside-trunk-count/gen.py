import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

size, kind = A[1], A[2]
out = ["["]
level = 1
limit = 60 if kind == "deep" else 5
while len(out) + level < size - 2:
    r = rng.random()
    opening = {"deep": 0.6, "boxes": 0.45}.get(kind, 0.25)
    closing = 0.05 if kind == "deep" else opening if kind == "boxes" else 0.2
    if r < opening and level < limit:
        out.append("[")
        level += 1
    elif r < opening + closing and level > 1:
        out.append("]")
        level -= 1
    elif kind == "boxes" and rng.random() < 0.8:
        continue
    elif kind == "zero":
        out.append(str(rng.choice([0, 1, -1])))
    else:
        out.append(str(rng.randint(-1000, 1000) if kind != "small" else rng.randint(-3, 3)))
out += ["]"] * level
print(" ".join(out))
