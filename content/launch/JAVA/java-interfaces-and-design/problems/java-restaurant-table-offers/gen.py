import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
print(q)
if kind == "long":
    print("offer 1 percent 3")
    for i in range(1, q):
        if i <= q // 2:
            print("add 1", rng.randint(1, 9))
        else:
            print("due 1")
else:
    hi = 1 if kind == "one" else 2 if kind == "two" else 50 if kind == "wide" else 3
    for i in range(q):
        t = rng.randint(1, hi)
        r = rng.randint(1, 20)
        if i == q - 1 or r <= 4:
            print("due", t)
        elif r <= 10:
            price = 100 * rng.randint(1, 3) if kind == "round" else rng.randint(600, 1000) if kind == "rich" else rng.randint(1, 1000)
            print("add", t, price)
        elif r <= 14:
            word = rng.choice(["flat", "percent", "star", "none", "bogo"] if kind != "round" else ["flat", "flat", "percent"])
            x = rng.choice([0, 100, 50, rng.randint(1, 100)]) if kind != "round" else rng.choice([100, 50, 33])
            print("offer", t, word, x)
        elif r <= 16 and kind != "rich":
            print("close", t)
        else:
            print("more", t, rng.randint(1, hi))
