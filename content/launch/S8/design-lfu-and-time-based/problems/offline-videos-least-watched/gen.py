import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

mode = A[1]
# Args: seed mode [slots q keys]. "anti": only new videos on a full shelf of 25000.
# "ties": every video gets the same number of uses in a shuffled order, then new videos arrive.
# "redownload": uses come from downloading again, which must count and replace the minute.
# "forget": a small shelf where removed videos come back and must start at 1 use.
# "tiny": one to three slots, so the lowest use count keeps moving up and back to 1.
# "busy": a full shelf of 20000 where all but a few videos are used often.
if mode == "ties":
    slots = 8000
    print(slots, 50000)
    ids = list(range(1, slots + 1))
    for v in ids:
        print("D", v, v % 1000)
    for _ in range(3):
        rng.shuffle(ids)
        for v in ids:
            print("R", v)
    for i in range(50000 - 4 * slots):
        if i % 4 == 3:
            print("R", rng.randint(1, slots))
        else:
            print("D", slots + 1 + i, i % 1000)
elif mode == "redownload":
    print(300, 40000)
    for i in range(40000):
        v = rng.randint(1, 100) if rng.random() < 0.5 else rng.randint(101, 1000)
        if rng.random() < 0.85:
            print("D", v, rng.randint(0, 1000))
        else:
            print("R", v)
elif mode == "forget":
    print(4, 40000)
    for i in range(40000):
        v = rng.randint(1, 7)
        if rng.random() < 0.6:
            print("D", v, rng.randint(0, 1000))
        else:
            print("R", v)
elif mode == "tiny":
    slots = rng.randint(1, 3)
    print(slots, 30000)
    for i in range(30000):
        v = rng.randint(1, slots + 2)
        print("R", v) if rng.random() < 0.6 else print("D", v, rng.randint(0, 1000))
elif mode == "busy":
    print(20000, 50000)
    for v in range(1, 20001):
        print("D", v, v % 1000)
    for v in range(20000, 5, -1):
        print("R", v)
    for i in range(50000 - 20000 - 19995):
        print("D", 20001 + i, 1) if i % 3 else print("R", rng.randint(1, 20000 + i))
elif mode == "anti":
    q = 50000
    print(25000, q)
    for i in range(q):
        print("D", i + 1, i % 1000)
else:
    slots, q, keys = A[2], A[3], A[4]
    print(slots, q)
    for i in range(q):
        if rng.random() < 0.55:
            print("D", rng.randint(1, keys), rng.randint(0, 99))
        else:
            print("R", rng.randint(1, keys))
