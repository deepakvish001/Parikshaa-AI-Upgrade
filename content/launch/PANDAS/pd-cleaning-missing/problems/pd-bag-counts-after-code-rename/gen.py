import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import itertools
kind = A[1]
letters = "ABCD"
pool = [c for c in letters] + [a + b for a in letters for b in letters]
names = ["city", "rural", "air", "rail", "fast", "gold", "bulk", "local", "north", "south"]
def case(n, r, m, b):
    olds = rng.sample(pool, r)
    print(r)
    for o in olds:
        print(o, rng.choice(pool))
    print(m)
    bags = rng.sample(names, b)
    codes = rng.sample(pool, m)
    for c in codes:
        print(c, rng.choice(bags))
    print(b)
    print(*bags)
    print(n)
    print(*[rng.choice(pool) for _ in range(n)])
if kind == "small":
    t = rng.randint(3, 7)
    print(t)
    for _ in range(t):
        case(rng.randint(1, 10), rng.randint(0, 6), rng.randint(1, 8), rng.randint(1, 4))
elif kind == "large":
    print(200)
    for _ in range(200):
        case(100, rng.randint(0, 12), rng.randint(1, 20), rng.randint(1, 10))
elif kind == "chain":
    print(300)
    for _ in range(300):
        print(3)
        print("A B")
        print("B C")
        print("C A")
        print(3)
        print("A city")
        print("B air")
        print("C rail")
        print(4)
        print("rail city air gold")
        print(60)
        print(*[rng.choice(["A", "B", "C", "AB", "D"]) for _ in range(60)])
else:
    print(1)
    case(20000, 20, 20, 10)
