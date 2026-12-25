import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
print(q)
big = 1000000 if kind in ("big", "up") else 6
last = {1: 0, 2: 0}
for _ in range(q):
    t = 1 if kind == "one" else rng.randint(1, 2)
    d = rng.randint(-big, big)
    if kind == "up":
        d = big
    elif kind == "zero" and rng.randint(1, 2) == 1:
        d = -last[t]
    elif kind == "down":
        d = -rng.randint(0, big)
    if last[t] + d >= 0:
        last[t] += d
    print(t, d)
