import random
import sys

# Args: seed, then either the random shape (n, m, B, mc) or a mode name:
#   one: every attachment belongs to machine 1, whose own gain is 0
#   opener: half the machines give nothing but open strong attachments
#   ratio: a cheap good with the best rate blocks two goods that fill the money exactly
#   spend: gain is 100 times the cost, so the money must be filled as far as it can go
A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

if isinstance(A[1], str):
    mode = A[1]
    if mode == "one":
        print(200, 800, 5000)
        print(rng.randint(100, 300), 0)
        for _ in range(199):
            print(rng.randint(200, 900), rng.randint(0, 20000))
        for _ in range(800):
            print(1, rng.randint(1, 60), rng.randint(1, 10**6))
    elif mode == "opener":
        print(200, 800, 5000)
        for j in range(200):
            print(rng.randint(100, 400), 0 if j % 2 == 0 else rng.randint(1000, 300000))
        for _ in range(800):
            print(2 * rng.randint(0, 99) + 1, rng.randint(20, 300), rng.randint(1, 10**6))
    elif mode == "ratio":
        print(200, 800, 5000)
        low = rng.randint(1000, 3000)
        print(2, low)
        print(2500, 500000)
        print(2500, 500000)
        for _ in range(197):
            print(rng.randint(2600, 5000), rng.randint(0, 1000))
        for _ in range(800):
            print(rng.randint(4, 200), rng.randint(2600, 5000), rng.randint(1, 1000))
    elif mode == "spend":
        print(60, 240, 4999)
        for _ in range(60):
            c = 2 * rng.randint(100, 900)
            print(c, 100 * c)
        for _ in range(240):
            c = 2 * rng.randint(100, 900) + (1 if rng.random() < 0.02 else 0)
            print(rng.randint(1, 60), c, 100 * c)
    else:
        sys.exit("unknown mode " + mode)
    sys.exit(0)

n, m, B, mc = A[1], A[2], A[3], A[4]
top = 10**6 if n > 20 else 30
print(n, m, B)
for _ in range(n):
    print(rng.randint(1, mc), rng.randint(0, top // 3))
for _ in range(m):
    print(rng.randint(1, n), rng.randint(1, mc), rng.randint(1, top))
