import random
import sys

# Args: seed, then either the random shape (n, P, mp, mc) or a mode name:
#   short: all packs together give one plate too few
#   flat: every pack costs the same, so many ways tie on money
#   over: one huge cheap pack overshoots P by far
#   rate: the cheapest pack per plate is not part of the best answer
#   money: cost equals plates, so the answer is the smallest total that is P or more
A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

if isinstance(A[1], str):
    mode = A[1]
    if mode == "short":
        print(100, 10000)
        for i in range(100):
            print(100 if i < 99 else 99, rng.randint(1, 100000))
    elif mode == "flat":
        print(100, rng.randint(8000, 10000))
        for _ in range(100):
            print(rng.randint(100, 2000), 100000)
    elif mode == "over":
        n, P = 100, rng.randint(100, 300)
        print(n, P)
        huge = rng.randrange(n)
        for i in range(n):
            if i == huge:
                print(10000, 5)
            else:
                print(rng.randint(1, 50), rng.randint(1000, 100000))
    elif mode == "rate":
        print(100, 10000)
        print(6000, 60000)
        print(5000, 51000)
        print(5000, 51000)
        for _ in range(97):
            p = rng.randint(1, 30)
            print(p, p * 1000)
    elif mode == "money":
        print(100, rng.randint(7000, 9000))
        for _ in range(100):
            p = 2 * rng.randint(20, 150)
            print(p, p)
    else:
        sys.exit("unknown mode " + mode)
    sys.exit(0)

n, P, mp, mc = A[1], A[2], A[3], A[4]
print(n, P)
for _ in range(n):
    print(rng.randint(1, mp), rng.randint(1, mc))
