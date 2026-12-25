import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
n = 1 if kind == "one" else rng.randint(2, 4) if q <= 20 else 100
hi = 9 if q <= 20 else 500
print(n, q)
for i in range(n):
    print("m%d" % (i + 1))
made = 0
for k in range(q):
    r = rng.randint(1, 10)
    m = rng.randint(1, n)
    if made == 0 or r <= 3:
        made += 1
        print(1, m, rng.randint(1, hi))
    elif r <= 7 or (r <= 9 and kind == "press"):
        b = 1 if kind == "old" else rng.randint(1, made)
        print(2, b, rng.choice(["bare", "screen"]))
    elif r == 8:
        print(3, m, "r%d" % k)
    else:
        print(4, m, rng.randint(1, hi))
