import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
words = ["asha", "bala", "chitra", "dev", "esha", "firoz", "gita", "hari"]
print(q)
shows = 0
for i in range(q):
    t = rng.randint(1, 2)
    r = rng.randint(1, 100)
    if kind == "one":
        t = 1
    if kind == "grow":
        r = 1 if i < q - 20 else r
    if kind == "drain":
        r = 1 if i < q // 4 else rng.choice([50, 70])
    if kind == "moves":
        r = 1 if i < q // 4 else rng.choice([1, 70, 70, 70, 50])
    if r <= 40:
        print("push", t, rng.choice(words))
    elif r <= 55:
        print("pop", t)
    elif r <= 65:
        print("top", t)
    elif r <= 88 or shows >= 20:
        print("move", t)
    else:
        shows += 1
        print("show", t)
