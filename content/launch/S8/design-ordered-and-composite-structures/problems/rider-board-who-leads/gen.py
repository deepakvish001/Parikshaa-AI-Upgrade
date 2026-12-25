"""Args: seed mode [...].

large q riders top pct : random operations, `pct` percent leave.
anti   : many riders, then changes (slow for a search over riders).
back   : a total goes up and returns to an old value, so its age is new.
rejoin : the leader leaves and joins again with the same points as before.
sunk   : penalties keep every total at or below zero.
"""
import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

mode = A[1]
if mode == "back":
    q = 50000
    print(q)
    n = rng.randint(3, 6)
    lines = ["A %d 100" % r for r in range(1, n + 1)]
    while len(lines) < q:
        r, x = rng.randint(1, n), rng.randint(1, 50)
        sign = rng.choice((1, -1))
        lines += ["A %d %d" % (r, sign * x), "A %d %d" % (r, -sign * x)]
    print("\n".join(lines[:q]))
elif mode == "rejoin":
    q = 50000
    print(q)
    n = rng.randint(3, 6)
    lines = ["A %d 500" % r for r in range(1, n + 1)]
    order = list(range(1, n + 1))
    while len(lines) < q:
        r = order.pop(0) if rng.random() < 0.7 else order.pop(rng.randrange(len(order)))
        order.append(r)
        lines += ["L %d" % r, "A %d 500" % r]
    print("\n".join(lines[:q]))
elif mode == "sunk":
    q = 50000
    print(q)
    for i in range(q):
        r = rng.randint(1, 40)
        if rng.random() < 0.12:
            print("L", r)
        else:
            print("A", r, -rng.randint(1, 3))
elif mode == "anti":
    q = 50000
    print(q)
    for i in range(q // 2):
        print("A", i + 1, rng.randint(1, 1000))
    for i in range(q // 2):
        print("A", rng.randint(1, q // 2), rng.choice((-1, 1)) * rng.randint(1, 1000))
else:
    q, riders, top, pct = A[2], A[3], A[4], A[5]
    print(q)
    for i in range(q):
        r = rng.randint(1, riders)
        if rng.randrange(100) < pct:
            print("L", r)
        else:
            print("A", r, rng.choice((-1, 1, 1)) * rng.randint(1, top))
