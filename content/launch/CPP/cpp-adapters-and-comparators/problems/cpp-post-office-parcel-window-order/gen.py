import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
print(q)
big = 10 ** 9
for i in range(q):
    r = rng.randint(1, 100)
    add = 60
    if kind == "back":
        add = 30
    if kind == "drain":
        add = 90 if i < q // 2 else 0
    if r <= add or i < 2:
        cls = 1 if kind in ("oneclass", "same") else rng.randint(1, 3)
        if kind == "same":
            g = big
        elif kind == "big":
            g = rng.randint(big - 3, big)
        elif kind == "wide":
            g = rng.randint(1, big)
        else:
            g = rng.randint(1, 4)
        print("A", cls, g)
    else:
        print("R" if rng.randint(1, 100) <= (80 if kind == "back" else 30) else "S")
