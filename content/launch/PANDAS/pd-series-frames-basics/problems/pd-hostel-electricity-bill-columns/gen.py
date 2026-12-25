import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, total, kind = A[1], A[2], A[3]
print(t)
left = total
for i in range(t):
    n = max(1, left // (t - i))
    left -= n
    rate = 100 if kind == "big" else rng.randint(1, 10)
    fixed = 1000 if kind == "big" else rng.randint(0, 50)
    print(n, rate, fixed)
    print("room,units,paid")
    for _ in range(n):
        units = 100000 if kind == "big" and rng.random() < 0.5 else rng.randint(0, 20)
        bill = units * rate + fixed
        if kind == "exact":
            paid = max(0, bill + rng.randint(-1, 1))
        elif kind == "over":
            paid = bill + rng.randint(0, 40)
        elif kind == "none":
            paid = 0
        else:
            paid = rng.randint(0, bill + 30)
        print(f"{rng.randint(1, 9999)},{units},{min(paid, 20000000)}")
