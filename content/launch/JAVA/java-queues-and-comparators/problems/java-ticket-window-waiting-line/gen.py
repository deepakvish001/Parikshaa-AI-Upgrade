import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
words = ["asha", "bala", "chitra", "dev", "esha", "firoz", "gita", "hari"]
print(q)
shows = 0
for i in range(q):
    w = rng.randint(1, 2)
    r = rng.randint(1, 100)
    if kind == "one":
        w = 1
    if kind == "grow":
        r = 1 if i < q - 30 else r
    if kind == "close":
        r = 1 if i < q // 2 else rng.choice([1, 75, 75, 45])
    if kind == "drain":
        r = 1 if i < q // 4 else rng.choice([45, 45, 65])
    if r <= 40:
        print("join", w, rng.choice(words))
    elif r <= 55:
        print("serve", w)
    elif r <= 63:
        print("front", w)
    elif r <= 74:
        print("skip", w)
    elif r <= 86 or shows >= 20:
        print("close", w)
    else:
        shows += 1
        print("show", w)
