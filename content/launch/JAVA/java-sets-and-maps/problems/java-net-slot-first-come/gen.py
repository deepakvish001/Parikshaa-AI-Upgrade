import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
names = ["asha", "ravi", "meena", "om", "jai"]
slots = {"tight": [1, 2], "mid": [1, 2, 3, 4, 5], "huge": [1, 999999999, 1000000000, 128, 500]}.get(kind)
print(q)
for i in range(q):
    g = rng.randint(1, 2)
    if kind == "allbook":
        print(g, "book", 1000000000 - i, rng.choice(names))
        continue
    slot = rng.choice(slots) if slots else rng.randint(1, 3000)
    cmd = rng.choice(["book", "book", "who", "cancel"])
    if cmd == "book":
        print(g, cmd, slot, rng.choice(names))
    else:
        print(g, cmd, slot)
