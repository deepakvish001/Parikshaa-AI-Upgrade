import random
import sys

# Args: seed, then either the random shape (n, M, max setup, min cook, max cook) or a mode name:
#   paste: paste takes very long, so only a few dishes can be opened
#   gap: long plates leave large gaps after the dish with the best rate
#   nopaste: no dish needs paste
#   single: each plate is longer than half of the time, so at most one plate is cooked
A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

if isinstance(A[1], str):
    mode = A[1]
    if mode == "paste":
        print(100, 10000)
        for _ in range(100):
            t = rng.randint(1, 20)
            print(rng.randint(2500, 5000), t, t * 1000 + rng.randint(0, 999))
    elif mode == "gap":
        print(100, 10000)
        for _ in range(100):
            t = rng.randint(1100, 4900)
            print(rng.randint(0, 300), t, t * 20 + rng.randint(0, 400))
    elif mode == "nopaste":
        print(100, rng.randint(9000, 10000))
        for _ in range(100):
            t = rng.randint(700, 3000)
            print(0, t, t * 30 + rng.randint(0, 900))
    elif mode == "single":
        print(100, 10000)
        for _ in range(100):
            t = rng.randint(5001, 9000)
            print(rng.randint(0, 1000), t, rng.randint(1, 100000))
    else:
        sys.exit("unknown mode " + mode)
    sys.exit(0)

n, M, smax, low, tmax = A[1], A[2], A[3], A[4], A[5]
print(n, M)
for _ in range(n):
    t = rng.randint(low, tmax)
    print(rng.randint(0, smax), t, rng.randint(1, 100000) if n > 20 else t * 2 + rng.randint(0, 5))
