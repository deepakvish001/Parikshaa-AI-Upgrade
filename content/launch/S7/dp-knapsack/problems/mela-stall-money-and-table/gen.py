import random
import sys

# Args: seed, then either the random shape (n, M, S, max cost and area) or a mode name:
#   purse: money is the limit that bites
#   table: table space is the limit that bites
#   rate: a tiny lot with the best rate blocks two lots that fill both limits
#   crossed: costly lots are small and cheap lots are large
A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

if isinstance(A[1], str):
    mode = A[1]
    if mode == "purse":
        print(100, rng.randint(15, 30), 100)
        for _ in range(100):
            print(rng.randint(2, 12), rng.randint(1, 8), rng.randint(1, 10**6))
    elif mode == "table":
        print(100, 100, rng.randint(15, 30))
        for _ in range(100):
            print(rng.randint(1, 8), rng.randint(2, 12), rng.randint(1, 10**6))
    elif mode == "rate":
        print(100, 100, 100)
        print(1, 1, rng.randint(30000, 90000))
        print(50, 50, 999999)
        print(50, 50, 999999)
        for _ in range(97):
            print(rng.randint(60, 100), rng.randint(60, 100), rng.randint(1, 1000))
    elif mode == "crossed":
        print(100, 100, 100)
        for _ in range(100):
            c = rng.randint(1, 40)
            print(c, 41 - c, rng.randint(500000, 10**6))
    else:
        sys.exit("unknown mode " + mode)
    sys.exit(0)

n, M, S, top = A[1], A[2], A[3], A[4]
print(n, M, S)
for _ in range(n):
    print(rng.randint(1, top), rng.randint(1, top), rng.randint(1, 10**6 if n > 20 else 30))
