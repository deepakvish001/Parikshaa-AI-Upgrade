import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

mode = A[1]
# Args: seed mode [q keys share]. "anti": many different songs waiting once (searching all is slow).
# "ties": a few songs with equal counts, plays and requests mixed (latest WAITING request decides).
# "stairs": song i gets i requests in mixed order, then everything is played.
# "updown": bursts of requests and longer bursts of plays, so the highest count falls to empty.
# "onesong": one song with a huge pile next to many songs waiting once.
if mode == "ties":
    print(40000)
    for i in range(40000):
        print("R", rng.randint(1, 5)) if rng.random() < 0.55 else print("P")
elif mode == "stairs":
    reqs = [s for s in range(1, 198) for _ in range(s)]
    rng.shuffle(reqs)
    print(2 * len(reqs) + 2)
    for s in reqs:
        print("R", s)
    for i in range(len(reqs) + 2):
        print("P")
elif mode == "updown":
    ops = []
    while len(ops) < 40000:
        ops += ["R %d" % rng.randint(1, 4) for _ in range(rng.randint(1, 8))]
        ops += ["P"] * rng.randint(1, 10)
    print(40000)
    print("\n".join(ops[:40000]))
elif mode == "onesong":
    print(50000)
    for i in range(30000):
        print("R", 100000) if i % 2 == 0 else print("R", i)
    for i in range(20000):
        print("P")
elif mode == "anti":
    q = 40000
    print(q)
    for i in range(q // 2):
        print("R", i + 1)
    for i in range(q // 2):
        print("P")
else:
    q, keys, share = A[2], A[3], A[4]
    print(q)
    for i in range(q):
        if rng.randint(1, 100) <= share:
            print("R", rng.randint(1, keys))
        else:
            print("P")
