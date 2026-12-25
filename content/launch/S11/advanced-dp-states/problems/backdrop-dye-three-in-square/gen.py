import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
if kind == "small":
    h, w, k = rng.randint(1, 3), rng.randint(1, 3), rng.randint(1, 4)
elif kind == "tall":
    h, w, k = rng.randint(3, 4), 2, rng.randint(2, 4)
elif kind == "wide":
    h, w, k = 2, rng.randint(3, 4), rng.randint(2, 4)
elif kind == "line":
    h, w = rng.choice([(1, rng.randint(2, 8)), (rng.randint(2, 6), 1)])
    k = rng.randint(1, 4)
elif kind == "max":
    h, w, k = 6, 200, 10**9 - rng.randint(0, 1000)
elif kind == "fewdyes":
    h, w, k = 6, 200 - rng.randint(0, 3), rng.randint(3, 7)
else:
    h, w, k = rng.randint(4, 6), rng.randint(100, 200), rng.randint(1000, 10**9)
print(h, w, k)
