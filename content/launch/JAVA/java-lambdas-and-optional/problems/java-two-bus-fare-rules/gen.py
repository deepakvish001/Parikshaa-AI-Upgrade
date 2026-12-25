import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
def pair():
    if kind == "big":
        return 1000, 100
    if kind == "zero":
        return rng.randint(0, 1), rng.randint(0, 1)
    return rng.randint(0, 50), rng.randint(0, 20)
for _ in range(2):
    print(*pair())
print(q)
for _ in range(q):
    km = 10000 if kind == "big" else rng.choice([0, 0, 1, rng.randint(0, 30)])
    bus = 1 if kind == "one" else rng.randint(1, 2)
    print(bus, km)
