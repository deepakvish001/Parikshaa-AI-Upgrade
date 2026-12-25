# Modes (after the seed): anti, diag (centre and diagonals), swap (flags replaced),
# break (one lift breaks many lines), fullrow (corner of full lines toggled),
# else: n q lift%.
import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

mode = A[1]
if mode == "anti":
    n, q = 2000, 50000
    print(n, q)
    for i in range(q):
        print("P", 1, i % n + 1, 1 + (i // n) % 2)
elif mode == "diag":
    # a tiny odd ground: the centre lies on a row, a column and both diagonals
    n, q = 3, 30000
    print(n, q)
    for i in range(q):
        r, c = rng.choice([(1, 1), (2, 2), (3, 3), (1, 3), (3, 1), (2, 2)])
        if rng.random() < 0.2:
            print("L", r, c)
        else:
            print("P", r, c, 1 if rng.random() < 0.9 else 2)
elif mode == "swap":
    # both teams keep overwriting squares, often with their own flag again
    n, q = 2, 30000
    print(n, q)
    team = 1
    for i in range(q):
        if i % 40 == 0:
            team = 3 - team
        print("P", rng.randint(1, n), rng.randint(1, n), team if rng.random() < 0.9 else 3 - team)
elif mode == "break":
    # the whole ground belongs to one team, then one lift breaks several lines at once
    n, q = 5, 39990
    print(n, q)
    for i in range(q // 30):
        for r in range(1, 6):
            for c in range(1, 6):
                print("P", r, c, 1)
        r, c = rng.choice([(3, 3), (1, 1), (5, 1), (2, 4), (1, 2)])
        print("L", r, c)
        print("L", r, c)
        print("P", r, c, 1)
        print("P", r, c, 2)
        print("P", r, c, 1)
elif mode == "fullrow":
    # one row and one column are full, and their shared corner keeps being lifted
    n, q = 2000, 50000
    print(n, q)
    for c in range(1, n + 1):
        print("P", 1, c, 1)
    for r in range(2, n + 1):
        print("P", r, 1, 1)
    for i in range(q - 2 * n + 1):
        if i % 2:
            print("P", 1, 1, 1)
        else:
            print("L", 1, 1)
else:
    n, q, liftpct = A[2], A[3], A[4]
    print(n, q)
    for i in range(q):
        r, c = rng.randint(1, n), rng.randint(1, n)
        if rng.randrange(100) < liftpct:
            print("L", r, c)
        else:
            print("P", r, c, 1 if rng.random() < 0.7 else 2)
