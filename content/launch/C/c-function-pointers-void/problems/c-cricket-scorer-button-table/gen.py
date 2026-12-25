import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
names = ["run", "undo", "boost", "best"]
other = ["runs", "ru", "bes", "bestx", "und", "boosts", "six", "nur"]
print(q)
for _ in range(q):
    name = rng.choice(names)
    x = rng.randint(0, 12)
    if kind == "odd" and rng.randint(0, 1):
        name = rng.choice(other)
    if kind == "mix" and rng.randint(0, 6) == 0:
        name = rng.choice(other)
    if kind == "big":
        x = rng.choice([1000000, 999999, 500000, 2, 3, 0, 1])
    if kind == "down" and rng.randint(0, 1):
        name = "undo"
    if kind == "up":
        name = rng.choice(["run", "boost"])
        x = rng.randint(2, 1000000)
    print(name, x)
