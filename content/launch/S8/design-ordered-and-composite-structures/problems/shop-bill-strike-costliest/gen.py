# Modes (after the seed): anti (only strikes), ties (equal prices), zombie (newest
# struck then undo), stale (many undone before a strike), undo (long run of undos),
# else: q top undo% strike%.
import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

mode = A[1]
if mode == "anti":
    q = 60000
    print(q)
    for i in range(40000):
        print("A", rng.randint(1, 1000000))
    for i in range(q - 40000):
        print("S")
elif mode == "ties":
    # very few prices, so the oldest of the equal lines matters; undo takes the newest
    q = 30000
    print(q)
    for i in range(q):
        r = rng.random()
        if r < 0.5:
            print("A", rng.choice([5, 5, 5, 9]))
        elif r < 0.8:
            print("S")
        else:
            print("U")
elif mode == "zombie":
    # the newest line is the costliest: it is struck, and the next undo must pass over it
    q = 30000
    print(q)
    for i in range(q // 5):
        print("A", 2 * i + 1)
        print("A", 2 * i + 2)
        print("S")
        print("U")
        print("A", rng.randint(1, 1000000))
elif mode == "stale":
    # many costly lines are undone, so many dead entries must be passed before a strike
    q = 30000
    print(q)
    for i in range(q // 10):
        for p in range(1, 5):
            print("A", 100 * i + p)
        for _ in range(4):
            print("U")
        print("A", 7)
        print("S")
elif mode == "undo":
    # a very long bill where the cheapest lines are undone one by one
    print(60000)
    for i in range(30000):
        print("A", 1000000 - i)
    for i in range(30000):
        print("U")
else:
    q, top, u, s = A[2], A[3], A[4], A[5]
    print(q)
    for i in range(q):
        r = rng.randrange(100)
        if r < u:
            print("U")
        elif r < u + s:
            print("S")
        else:
            print("A", rng.randint(1, top))
