import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
price = 1 if kind == "one" else rng.randint(2, 30)
name = rng.choice(["lunch", "snack", "tea", "dinner", "name", "price", "constructor"[:8]])
print(name, price, q)
for _ in range(q):
    if rng.random() < (0.5 if kind == "put" else 0.25):
        v = price * rng.randint(0, 5) + rng.choice([0, 0, 1, price - 1])
        print("put", min(v, 1000000))
    else:
        x = rng.randint(-1000, 0) if kind == "bad" else rng.choice([rng.randint(-40, 60), price, price - 1, 0])
        print("top", max(-1000, min(1000, x)))
