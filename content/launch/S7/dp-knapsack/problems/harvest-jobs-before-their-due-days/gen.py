import random
import sys

# Args: seed, then either the random shape (n, max days, max due) or a mode name:
#   reverse: due days are given from the latest to the earliest and time is tight
#   rate: a short field with the best pay per day blocks two long ones
#   never: many rich fields are longer than their own due day
#   waves: only three due days, each shared by many fields
A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

if isinstance(A[1], str):
    mode = A[1]
    if mode == "reverse":
        print(100)
        for i in range(100):
            print(rng.randint(60, 180), 10000 - 99 * i, rng.randint(1, 10**6))
    elif mode == "rate":
        print(100)
        print(2, 10000, rng.randint(3000, 9000))
        print(5000, 10000, 999999)
        print(5000, 10000, 999999)
        for _ in range(97):
            print(rng.randint(9000, 10000), 10000, rng.randint(1, 1000))
    elif mode == "never":
        print(100)
        for i in range(100):
            u = rng.randint(100, 5000)
            if i % 2 == 0:
                print(u + rng.randint(1, 5), u, 10**6)
            else:
                print(rng.randint(100, 900), u, rng.randint(1, 1000))
    elif mode == "waves":
        print(100)
        for _ in range(100):
            print(rng.randint(50, 400), rng.choice([1000, 2500, 4000]), rng.randint(1, 10**6))
    else:
        sys.exit("unknown mode " + mode)
    sys.exit(0)

n, md, mu = A[1], A[2], A[3]
print(n)
for _ in range(n):
    print(rng.randint(1, md), rng.randint(max(1, mu // 3), mu), rng.randint(1, 10**6 if n > 20 else 40))
