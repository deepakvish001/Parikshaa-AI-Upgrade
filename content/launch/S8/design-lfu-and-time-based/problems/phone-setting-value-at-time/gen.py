import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

mode = A[1]
# Args: seed mode [q keys big]. "anti": one setting with a long history (reading all is slow).
# "exact": questions exactly at a change time, one before it or one after it.
# "before": questions before a setting's first change or about settings never changed.
# "many": up to 100000 different settings with short histories.
# "late": times near 10^9 and questions about the oldest moments of long histories.
if mode == "exact":
    print(40000)
    seen, now = [], 1
    for i in range(40000):
        if i % 2 == 0:
            now += rng.randint(1, 3)
            k = rng.randint(1, 3)
            seen.append((k, now))
            print("S", k, now, rng.randint(0, 10**6))
        else:
            k, t = rng.choice(seen)
            print("G", k, t + rng.choice((-1, 0, 0, 1)))
elif mode == "before":
    print(40000)
    now = 500000
    for i in range(40000):
        if i % 2 == 0:
            now += rng.randint(1, 100)
            print("S", rng.randint(1, 50), now, rng.randint(0, 10**6))
        else:
            print("G", rng.randint(1, 100), rng.choice((1, rng.randint(1, now), now, 10**9)))
elif mode == "many":
    print(50000)
    now = 0
    for i in range(50000):
        if i % 5 < 3:
            now += 1
            print("S", rng.randint(1, 100000), now, rng.randint(0, 10**6))
        else:
            print("G", rng.randint(1, 100000), rng.randint(1, now))
elif mode == "late":
    print(40000)
    base = 10**9 - 30000
    for i in range(20000):
        print("S", 100000, base + i, rng.randint(0, 10**6))
    for i in range(20000):
        print("G", 100000, rng.choice((base - 1, base, base + rng.randint(0, 50), 10**9)))
elif mode == "anti":
    q = 40000
    print(q)
    for i in range(q // 2):
        print("S", 1, i + 2, i % 1000)
    for i in range(q // 2):
        print("G", 1, rng.randint(1, 30000))
else:
    q, keys, big = A[2], A[3], A[4]
    print(q)
    now = 0
    for i in range(q):
        k = rng.randint(1, keys)
        if rng.random() < 0.5:
            now += rng.randint(1, big)
            print("S", k, now, rng.randint(0, 1000))
        else:
            print("G", k, rng.randint(1, now + big))
