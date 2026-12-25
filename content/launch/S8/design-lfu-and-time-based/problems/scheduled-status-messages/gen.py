import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

mode = A[1]
# Args: seed mode [q people span]. "anti": one person with 20000 entries, then questions.
# "backwards": entries are added from the latest time to the earliest, questions in between.
# "replace": a few times are scheduled again and again, then cancelled once.
# "cancel": many entries are cancelled, questions must fall back to an earlier one.
# "exact": questions exactly at an entry, one before and one after, times near 10^9.
# "people": many people using the same few times.
if mode == "backwards":
    print(50000)
    now = 10**9
    for i in range(50000):
        if i % 2 == 0:
            now -= rng.randint(1, 100)
            print("S", 1, now, rng.randint(1, 10**6))
        else:
            print("Q", 1, rng.randint(now - 50, 10**9))
elif mode == "replace":
    print(40000)
    for i in range(40000):
        r = rng.random()
        t = rng.randint(1, 30)
        if r < 0.5:
            print("S", 1, t, rng.randint(1, 10**6))
        elif r < 0.65:
            print("C", 1, t)
        else:
            print("Q", 1, t + rng.randint(0, 1))
elif mode == "cancel":
    print(50000)
    for t in range(1, 15001):
        print("S", 7, t, rng.randint(1, 10**6))
    gone = list(range(2, 15001))
    rng.shuffle(gone)
    for t in gone:
        print("C", 7, t)
        print("Q", 7, rng.choice((t, 15000, rng.randint(1, 15000))))
    for i in range(50000 - 15000 - 2 * 14999):
        print("Q", 7, rng.randint(1, 15000))
elif mode == "exact":
    print(40000)
    seen = []
    for i in range(40000):
        if i % 2 == 0:
            t = rng.randint(10**9 - 10**5, 10**9 - 1)
            seen.append(t)
            print("S", 100000, t, rng.randint(1, 10**6))
        else:
            print("Q", 100000, rng.choice(seen) + rng.choice((-1, 0, 0, 1)))
elif mode == "people":
    print(40000)
    for i in range(40000):
        r = rng.random()
        p, t = rng.randint(1, 2000), rng.randint(1, 5)
        if r < 0.5:
            print("S", p, t, rng.randint(1, 10**6))
        elif r < 0.65:
            print("C", p, t)
        else:
            print("Q", p, t)
elif mode == "anti":
    q = 40000
    print(q)
    for i in range(q // 2):
        print("S", 1, i + 1, i % 1000 + 1)
    for i in range(q // 2):
        print("Q", 1, rng.randint(1, q))
else:
    q, people, span = A[2], A[3], A[4]
    print(q)
    for i in range(q):
        r = rng.random()
        p, t = rng.randint(1, people), rng.randint(1, span)
        if r < 0.45:
            print("S", p, t, rng.randint(1, 1000))
        elif r < 0.65:
            print("C", p, t)
        else:
            print("Q", p, t)
