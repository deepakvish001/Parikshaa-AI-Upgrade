import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

b, t, k, kind = A[1], A[2], A[3], A[4]
print(b)
for i in range(b):
    trips = t // b + (1 if i < t % b else 0)
    if kind == "uneven":
        trips = rng.randint(0, max(0, 2 * t // b))
    print(trips)
    for _ in range(trips):
        size = k
        if kind in ("mix", "uneven", "zeros"):
            size = rng.randint(0, k)
        if kind == "hollow":
            size = 0
        row = [0 if (kind == "zeros" and rng.random() < 0.7) else rng.randint(0 if kind == "mix" else 1, 999 if kind != "repeat" else 3) for _ in range(size)]
        print(size, *row)
