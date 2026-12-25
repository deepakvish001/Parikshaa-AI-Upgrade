import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
print(rng.randint(0, 5) if kind == "small" else rng.randint(0, 100), q)
for _ in range(q):
    if kind != "given" and rng.randint(1, 100) <= (40 if kind == "board" else 15):
        print("board", rng.choice([0, 1, 2, rng.randint(0, 100)]))
        continue
    w = 1000 if kind == "big" else rng.randint(1, 9)
    boxes = []
    for hi in (100, 100000, 100000):
        blank = {"blank": 100, "given": 0, "zero": 30}.get(kind, 55)
        if rng.randint(1, 100) <= blank:
            boxes.append("-")
        else:
            boxes.append(0 if kind == "zero" else rng.choice([0, rng.randint(1, hi), hi]))
    print("book", w, *boxes)
