import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
nums = rng.sample(range(1, 100000), n)
print(n, q)
for x in nums:
    late = 0 if kind == "ties" else rng.randint(0, 2 if kind == "close" else 1000)
    print(x, rng.randint(1, 20), late)
for i in range(q - 1):
    x = rng.random()
    t = rng.randint(1, n)
    m = 0 if kind == "ties" else rng.randint(0, 2 if kind == "close" else 100)
    if kind == "keep" and x < 0.5:
        print(rng.choice(["K %d" % t, "O"]))
    elif x < 0.25:
        print("D", t, m)
    elif x < 0.4:
        print("M", t, rng.randint(1, 20))
    elif x < 0.5:
        print("K", t)
    elif x < 0.65:
        print("O")
    elif x < 0.8:
        print("S", t)
    else:
        print("W")
print(rng.choice(["W", "O", "S %d" % rng.randint(1, n)]))
