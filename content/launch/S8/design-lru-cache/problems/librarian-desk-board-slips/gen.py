"""Args: seed mode [...].

rand cap q keys : random lookUps and writes.
anti            : a big board, then lookUps that find nothing (slow for list scans).
hot             : the oldest slip is looked up just before a new book needs a place.
rewrite         : the oldest slip gets a new shelf just before a new book needs a place.
tiny            : a board of one to three slips with a few books.
"""
import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

mode = A[1]
if mode in ("hot", "rewrite"):
    cap, q = rng.randint(20, 200), 50000
    print(cap, q)
    lines = ["W %d %d" % (b, rng.randint(1, 10**5)) for b in range(1, cap + 1)]
    order, new = list(range(1, cap + 1)), cap
    while len(lines) < q - 1:
        old = order.pop(0)
        if mode == "hot":
            lines.append("L %d" % old)
        else:
            lines.append("W %d %d" % (old, rng.randint(1, 10**5)))
        order.append(old)
        new += 1
        lines.append("W %d %d" % (new, rng.randint(1, 10**5)))
        gone = order.pop(0)
        order.append(new)
        lines.append("L %d" % (gone if rng.random() < 0.5 else old))
        if lines[-1] == "L %d" % old:
            order.remove(old)
            order.append(old)
    lines = lines[: q - 1] + ["L %d" % new]
    print("\n".join(lines))
elif mode == "tiny":
    cap, q = rng.randint(1, 3), 50000
    print(cap, q)
    for i in range(q - 1):
        if rng.random() < 0.5:
            print("L", rng.randint(1, cap + 2))
        else:
            print("W", rng.randint(1, cap + 2), rng.randint(1, 10**5))
    print("L", 1)
elif mode == "anti":
    q = 50000
    print(25000, q)
    for i in range(25000):
        print("W", i + 1, rng.randint(1, 10**5))
    for i in range(q - 25000 - 1):
        print("L", rng.randint(30000, 10**5))
    print("L", 1)
else:
    cap, q, keys = A[2], A[3], A[4]
    print(cap, q)
    for i in range(q - 1):
        if rng.random() < 0.5:
            print("L", rng.randint(1, keys))
        else:
            print("W", rng.randint(1, keys), rng.randint(1, 10**5))
    print("L", rng.randint(1, keys))
