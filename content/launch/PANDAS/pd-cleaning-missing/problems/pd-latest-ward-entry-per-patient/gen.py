import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
W = ["icu", "eye", "child", "burn", "bone", "heart"]
if kind == "small":
    t = rng.randint(3, 8)
    print(t)
    for _ in range(t):
        n = rng.randint(1, 9)
        print(n)
        for _ in range(n):
            print(rng.randint(1, 4), rng.choice(W[:3]))
elif kind == "large":
    print(200)
    for _ in range(200):
        print(100)
        for _ in range(100):
            print(rng.randint(1, 60), rng.choice(W))
elif kind == "distinct":
    print(2)
    for _ in range(2):
        print(10000)
        for p in rng.sample(range(1, 1000001), 10000):
            print(p, rng.choice(W))
else:
    print(1)
    print(20000)
    for i in range(20000):
        print(rng.randint(999900, 1000000), rng.choice(W))
