# Args: seed, largest n, largest bag, optional mode (stock, pouch, greedy, exact)
import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

most, top = A[1], A[2]
n = rng.randint(1, most)
cap = rng.randint(1, top)
if A[0] >= 40:
    n, cap = most, top
mode = A[3] if len(A) > 3 else "any"
if mode != "any":
    n, cap = most, top
    print(n, cap)
    for i in range(n):
        if mode == "stock":
            # little stock of light tins, so the counts decide
            print(rng.randint(1, 20), rng.randint(500, 1000), rng.randint(1, 4), rng.randint(0, 3))
        elif mode == "pouch":
            w = rng.randint(1, 30)
            print(w, rng.randint(1, 1000), rng.randint(50, 400), rng.randint(2000, 6000))
        elif mode == "greedy":
            # the best value per gram does not fill the bag, two plain halves do
            if i < 2:
                print(cap // 2, 900, 1, 0)
            else:
                print(cap // 2 + rng.randint(1, 50), 1000, 1, 0)
        else:
            w = rng.randint(90, 130)
            print(w, w, rng.randint(1, 3), rng.randint(1, 9))
    sys.exit(0)
print(n, cap)
for _ in range(n):
    if A[0] >= 50:
        print(rng.randint(1, 3), rng.randint(1, 1000), 10000, rng.randint(0, 5))
    else:
        w = rng.randint(1, max(1, cap // 3))
        q = rng.randint(0, max(1, cap // 3))
        print(w, rng.randint(1, 30), rng.randint(1, 5 if A[0] < 40 else 200), q)
