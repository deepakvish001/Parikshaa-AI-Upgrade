"""Args: seed mode [...].

rand cap life q keys step : random calls.
anti   : many stored scores, then reads that find nothing (slow for list scans).
edge   : reads land just before, exactly at, and just after the stale time.
reread : old scores are read (so they look fresh) and then go stale behind newer ones.
renew  : matches are saved again before they go stale, so their life starts again.
waves  : many scores saved together go stale all at once.
"""
import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

mode = A[1]
if mode == "edge":
    life, q = rng.randint(3, 9), 40000
    print(10**5, life, q)
    t, i, match = 0, 0, 0
    while i + 4 <= q:
        match = match % 10**5 + 1
        print("S", t, match, rng.randint(0, 1000))
        print("R", t + life - 1, match)
        print("R" + " %d %d" % (t + life, match))
        print("C", t + life)
        t += life
        i += 4
elif mode == "reread":
    q, block = 40000, 8
    print(100, 10, q)
    t, i = 0, 0
    while i + block <= q:
        a, b = rng.sample(range(1, 10**5), 2)
        print("S", t, a, rng.randint(0, 1000))
        print("S", t + 5, b, rng.randint(0, 1000))
        print("R", t + 6, a)
        print("C", t + 10)
        print("R", t + 10, a)
        print("R", t + 11, b)
        print("C", t + 14)
        print("C", t + 15)
        t += 15
        i += block
elif mode == "renew":
    life, q = 50, 40000
    print(rng.randint(8, 12), life, q)
    t = 0
    for i in range(q - 1):
        t += rng.randint(0, 6)
        r, match = rng.random(), rng.randint(1, 12)
        if r < 0.5:
            print("S", t, match, rng.randint(0, 1000))
        elif r < 0.8:
            print("R", t, match)
        else:
            print("C", t)
    print("C", t)
elif mode == "waves":
    q, size = 40000, 4000
    print(10**5, 2, q)
    t, i = 0, 0
    while i < q:
        for k in range(size - 4):
            print("S", t, k + 1, rng.randint(0, 1000))
        print("C", t)
        print("C", t + 1)
        print("C", t + 2)
        print("R", t + 2, rng.randint(1, size - 4))
        t += 2
        i += size
elif mode == "anti":
    q = 40000
    print(20000, 10**6, q)
    for i in range(20000):
        print("S", 1, i + 1, rng.randint(0, 1000))
    for i in range(q - 20001):
        print("R", 2, rng.randint(30000, 10**5))
    print("C", 3)
else:
    cap, life, q, keys, step = A[2], A[3], A[4], A[5], A[6]
    print(cap, life, q)
    t = 0
    for i in range(q):
        t = min(10**6, t + rng.randint(0, step))
        r = rng.random()
        match = rng.randint(1, keys)
        if i == q - 1:
            print("C", t)
        elif r < 0.45:
            print("S", t, match, rng.randint(0, 1000))
        elif r < 0.85:
            print("R", t, match)
        else:
            print("C", t)
