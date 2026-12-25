import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
if kind == "small":
    q = rng.randint(1, 4)
    print(q)
    for _ in range(q):
        print(rng.randint(1, n), rng.randint(1, n), rng.choice([0, 0, 1, 1, 2, 3]))
elif kind == "exact":
    print(1)
    print(n, A[3], A[4])
elif kind == "thin":
    q = rng.randint(1, 4)
    print(q)
    for _ in range(q):
        row = [rng.randint(1, 2), rng.randint(1, n)]
        rng.shuffle(row)
        print(row[0], row[1], rng.randint(0, 3))
else:
    q = 500
    print(q)
    for _ in range(q):
        if kind == "rand":
            print(rng.randint(n // 2, n), rng.randint(n // 2, n), rng.choice([0, 1, 2, 7, 100]))
        elif kind == "full":
            print(n - rng.randint(0, 100), n - rng.randint(0, 100), 0)
        elif kind == "skew":
            print(n - rng.randint(0, 100), rng.randint(1000, 3000), 0)
        else:
            print(rng.randint(1, n), rng.randint(1, n), rng.randint(0, n))
