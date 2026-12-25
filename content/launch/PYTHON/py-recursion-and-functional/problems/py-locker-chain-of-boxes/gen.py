import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

deep, kind = A[1], A[2]
def num():
    return str(rng.randint(-3, 3) if kind == "small" else rng.randint(1, 1000) if kind in ("chain", "up") else rng.randint(-1000, 1000))
out = []
if kind == "bare":
    out = ["["] * deep + ["]"] * deep
elif kind in ("chain", "up"):
    for i in range(deep):
        out.append("[")
        if kind == "chain" and (deep <= 8 or i % 2 == 0):
            out.append(num())
    for i in range(deep):
        if kind == "up" and i % 3 == 0:
            out.append(num())
        out.append("]")
else:
    level = 0
    size = deep * 3 - 2
    while True:
        r = rng.random()
        if level == 0:
            if out:
                break
            out.append("[")
            level = 1
        elif len(out) + level >= size:
            out.append("]")
            level -= 1
        elif r < 0.4 and level < deep:
            out.append("[")
            level += 1
        elif r < 0.55 and level > 1:
            out.append("]")
            level -= 1
        else:
            out.append(num())
print(" ".join(out))
