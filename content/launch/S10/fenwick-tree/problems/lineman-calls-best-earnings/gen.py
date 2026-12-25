import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
u, d = rng.randint(0, 10), rng.randint(0, 10)
if kind == "free":
    u = d = 0
elif kind == "onlyu":
    u, d = rng.randint(1, 10), 0
elif kind == "onlyd":
    u, d = 0, rng.randint(1, 10)
elif kind == "dear":
    u = d = 10000
elif kind in ("huge", "far"):
    u, d = 3, 7
elif kind == "uneven":
    u, d = 1, 100
print(n, u, d)
for i in range(n):
    x, w = rng.randint(1, 20), rng.randint(0, 60)
    if kind == "dear":
        x, w = rng.randint(1, 10**5), rng.randint(0, 10**9)
    elif kind == "huge":
        x, w = rng.randint(1, 50), rng.randint(9 * 10**8, 10**9)
    elif kind == "far":
        x, w = rng.choice((1, 2, 99999, 100000)), rng.randint(0, 10**6)
    elif kind == "wide":
        x, w = rng.randint(1, 10**5), rng.randint(0, 10**6)
    elif kind == "up":
        x = i + 1
    elif kind == "down":
        x = n - i + 1
    elif kind == "uneven":
        x, w = rng.randint(1, 100), rng.randint(0, 2000)
    elif kind == "zero":
        w = 0
    print(x, w)
