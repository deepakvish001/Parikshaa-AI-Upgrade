import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
print(q)
for _ in range(q):
    mark = rng.choice({"regex": ".|+*", "plain": ",;"}.get(kind, ".|,;+*"))
    if kind == "empty":
        print(mark)
        continue
    if kind == "marks":
        print(mark + mark * rng.randint(0, 100))
        continue
    size = 100 if kind == "long" else rng.randint(0, 8)
    row = "".join(mark if rng.randint(1, 3) == 1 else rng.choice("abX7") for _ in range(size))
    if kind == "ends":
        row = (mark + row + mark + mark)[:100]
    print(mark + row)
