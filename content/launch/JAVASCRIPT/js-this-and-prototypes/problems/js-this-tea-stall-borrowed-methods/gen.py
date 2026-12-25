import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
n = 1 if kind == "one" else rng.randint(2, 4) if q <= 20 else 100
hi = 9 if q <= 20 else 1000
print(n, q)
for i in range(n):
    print("stall%d" % (i + 1))
words = ["adrak", "elaichi", "tulsi", "laung", "pudina", "kesar"]
for _ in range(q):
    r = rng.randint(1, 10)
    s = 0 if kind == "head" and r % 2 else rng.randint(0, n)
    if kind == "slips" or r == 10:
        k = rng.randint(0, 6)
        print(4, rng.randint(0, k), k, *[rng.choice(words) for _ in range(k)])
    elif r <= 5:
        print(1, s, rng.randint(1, hi), rng.randint(1, hi))
    elif r <= 7:
        print(2, s, rng.randint(1, hi))
    else:
        print(3, s)
