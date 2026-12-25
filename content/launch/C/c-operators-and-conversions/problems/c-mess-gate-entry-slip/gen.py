import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

top, q, kind = A[1], A[2], A[3]
c = rng.randint(0, 3)
w = rng.randint(0, top)
if kind == "nocoupon":
    c = 0
elif kind == "coupons":
    c = 1000
elif kind == "rich":
    c, w = rng.randint(0, 5), 2000000000 - rng.randint(0, 1000)
elif kind == "poor":
    c, w = 0, rng.randint(0, 70)
elif kind == "exact":
    c, w = 1, rng.choice([30, 55, 65, 85, 120, 150])
print(c, w, q)
for _ in range(q):
    meal = 0 if kind == "tea" and rng.random() < 0.7 else rng.randint(1 if kind == "rich" else 0, 3)
    card = 0 if kind == "nocard" else 1 if rng.random() < 0.8 or kind == "rich" else 0
    print(meal, card)
