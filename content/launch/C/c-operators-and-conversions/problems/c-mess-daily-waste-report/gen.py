import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

top, q, kind = A[1], A[2], A[3]
print(q)
for _ in range(q):
    made = rng.randint(1, top)
    price = rng.randint(1, 100000 if top > 1000 else 20)
    wasted = rng.randint(0, made)
    if kind == "all":
        wasted = made
    elif kind == "none":
        wasted = 0
    elif kind == "edge":
        made = 2000 * rng.randint(1, max(1, top // 2000))
        wasted = max(0, made // 10 * rng.randint(1, 9) - rng.choice([0, 1, made // 2000]))
    elif kind == "max":
        made, price = 1000000000 - rng.randint(0, 9), 100000
        wasted = made - rng.randint(0, 1000)
    print(made, wasted, price)
