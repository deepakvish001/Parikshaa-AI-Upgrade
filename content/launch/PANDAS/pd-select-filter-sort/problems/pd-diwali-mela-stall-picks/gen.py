import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, m, kind = A[1], A[2], A[3]
print(t)
for _ in range(t):
    n = m if kind == "big" else rng.randint(1, m)
    budget, limit = rng.randint(0, 1000), rng.randint(0, 120)
    if kind in ("tight", "big"):
        budget, limit = rng.randint(100, 900), rng.randint(20, 100)
    print(n, budget, limit)
    for i in range(n):
        price, wait, coupon = rng.randint(0, 1000), rng.randint(0, 120), int(rng.random() < 0.15)
        if kind == "tight":
            price = max(0, min(1000, budget + rng.randint(-1, 1)))
            wait = max(0, min(120, limit + rng.randint(-1, 1)))
        if kind == "nocoupon":
            coupon = 0
        if kind == "costly":
            price, wait, coupon = rng.randint(900, 1000), rng.randint(100, 120), int(rng.random() < 0.3)
        print("s%d" % (i + 1), price, wait, coupon)
