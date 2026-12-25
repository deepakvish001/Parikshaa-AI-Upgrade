import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
print(q)
big = 1000000000
for _ in range(q):
    eat = kind == "eat" or kind == "repeat" or (kind != "calc" and rng.random() < 0.5)
    if eat:
        if kind == "repeat":
            r = rng.randint(1, 3)
        elif kind == "eat":
            r = rng.randint(1, 100000)
        else:
            r = rng.randint(1, 6)
        print("eat", r)
    else:
        if kind == "big":
            a, b = rng.choice([big, -big]), rng.choice([big, -big, 0])
        else:
            a, b = rng.randint(-9, 9), rng.randint(-9, 9)
        print("calc", rng.choice(["add", "most", "least", "gap"]), a, b)
