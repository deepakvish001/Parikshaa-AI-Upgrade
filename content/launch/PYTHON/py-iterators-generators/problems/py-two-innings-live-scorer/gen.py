import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
if kind == "wides":
    print(q)
    print(1, 10**9)
    print(5000, 10**9)
    for i in range(q):
        print(1 if rng.randint(1, 9) > 1 else 2, "wd")
else:
    long = kind in ("long", "dots")
    print(q)
    for _ in range(2):
        if long:
            print(5000, 10**9)
        else:
            print(rng.randint(1, 3), rng.randint(1, 30))
    weights = {"mix": [4, 4, 2, 2, 3, 1, 2, 2, 3], "wkts": [2, 2, 0, 0, 0, 0, 0, 8, 1], "long": [6, 6, 3, 2, 2, 1, 1, 0, 3], "dots": [1, 0, 0, 0, 0, 0, 0, 0, 0]}[kind]
    names = ["0", "1", "2", "3", "4", "5", "6", "W", "wd"]
    for _ in range(q):
        if not long and rng.randint(1, 40) == 1:
            print(rng.randint(1, 2), "new")
        else:
            print(rng.randint(1, 2), rng.choices(names, weights)[0])
