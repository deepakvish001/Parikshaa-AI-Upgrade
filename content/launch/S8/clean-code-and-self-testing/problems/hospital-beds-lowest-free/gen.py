import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

# Args: seed q mode [k]
# full (every bed taken, then leave and arrive in turn) | mix (k beds) | quit (many waiting patients
# leave before a bed is free) | lowest (beds freed in random order, lowest must be reused first)
# | oneline (one bed, a very long line served and abandoned)
q, mode = A[1], A[2]
if mode == "full":
    k = q // 2
    print(k, q)
    for i in range(k):
        print("A", i + 1)
    cur, nxt = k, k + 1
    for i in range(q - k):
        if i % 2 == 0:
            print("L", cur)
        else:
            print("A", nxt)
            cur = nxt
            nxt += 1
elif mode == "quit":
    k = q // 10
    m = 4 * q // 10
    print(k, q)
    for i in range(m):
        print("A", i + 1)
    gone = rng.sample(range(k + 1, m + 1), (m - k) * 3 // 4)
    for p in gone:
        print("L", p)
    holders = rng.sample(range(1, k + 1), k)
    for p in holders:
        print("L", p)
    for i in range(q - m - len(gone) - k):
        print("A", m + i + 1)
elif mode == "lowest":
    k = 2 * q // 5
    print(k, q)
    for i in range(k):
        print("A", i + 1)
    gone = rng.sample(range(1, k + 1), k // 2)
    for p in gone:
        print("L", p)
    for i in range(q - k - len(gone)):
        print("A", k + i + 1)
elif mode == "oneline":
    m = q // 2
    print(1, q)
    for i in range(m):
        print("A", i + 1)
    quit_ = list(range(m, 1, -2))
    for p in quit_:
        print("L", p)
    rest = [1] + [p for p in range(2, m + 1) if p % 2 != m % 2]
    for p in rest[: q - m - len(quit_)]:
        print("L", p)
    for i in range(q - m - len(quit_) - len(rest)):
        print("A", m + i + 1)
else:
    k = A[3]
    print(k, q)
    here, nxt = [], 1
    ids = list(range(1, q + 1))
    rng.shuffle(ids)
    for i in range(q):
        if here and rng.random() < 0.4:
            print("L", here.pop(rng.randrange(len(here))))
        else:
            print("A", ids[nxt - 1])
            here.append(ids[nxt - 1])
            nxt += 1
