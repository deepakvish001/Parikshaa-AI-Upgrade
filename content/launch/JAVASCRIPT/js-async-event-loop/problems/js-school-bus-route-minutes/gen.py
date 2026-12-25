import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

b, m, kind = A[1], A[2], A[3]
names = ["red", "blue", "green", "gold", "pink", "grey"]
print(b, m)
for i in range(b):
    length = rng.randint(1, 8)
    route = "".join(rng.choice("TS") for _ in range(length))
    if kind == "lights":
        route = "T" * length
    if kind == "clear":
        route = "S" * length
    if kind == "long":
        route = "".join(rng.choice("TS") for _ in range(8))
    if kind == "alt":
        route = ("TS" * 4 if i % 2 else "ST" * 4)[:length]
    if kind == "one-light":
        p = rng.randrange(length)
        route = "S" * p + "T" + "S" * (length - p - 1)
    print(rng.choice(names), route)
