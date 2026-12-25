import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
h = rng.randint(1, 30)
span, length, width = 60, 6, 20
if kind == "crowded":
    span = 8
if kind == "oneplace":
    width = 0
if kind == "cheaphire":
    h = rng.randint(1, 4)
if kind == "dear":
    h = 10000
if kind == "tight":
    width = 8
if kind in ("big", "bigchain", "bigcrowd", "bigdear"):
    span, length, width, h = 100000, 200, 10000, rng.randint(1000, 10000)
if kind == "bigchain":
    width = 300
if kind == "bigcrowd":
    span = 300
if kind == "bigdear":
    h = 10000
print(n, h)
for i in range(n):
    s = rng.randint(0, span - length - 1)
    e = s + rng.randint(1, length)
    if kind == "tight":
        s = rng.randint(0, 10) * 5
        e = s + rng.randint(1, 3)
    if kind == "chain":
        s = 10 * i
        e = s + rng.randint(1, 5)
    print(s, e, rng.randint(0, width))
