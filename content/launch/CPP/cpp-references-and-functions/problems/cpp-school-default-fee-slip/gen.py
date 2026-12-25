import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
print(q)
for _ in range(q):
    cls = rng.randint(1, 12)
    months = rng.randint(1, 12)
    percent = rng.choice([0, 1, 7, 33, 50, 99, 100, rng.randint(0, 100)])
    bus = rng.choice([0, 400, rng.randint(0, 2000)])
    k = rng.randint(1, 4)
    if kind in ("one", "two", "three", "four"):
        k = {"one": 1, "two": 2, "three": 3, "four": 4}[kind]
    if kind == "round":
        k, months, percent = rng.randint(3, 4), 12, rng.choice([1, 3, 7, 33, 67, 99])
    if kind == "big":
        k, cls, months, percent, bus = 4, 12, 12, 0, 2000
    print(k, *[cls, months, percent, bus][:k])
