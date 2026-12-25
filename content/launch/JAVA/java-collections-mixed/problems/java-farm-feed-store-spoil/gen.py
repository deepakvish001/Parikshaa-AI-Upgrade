import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
print(q)
if kind == "many":
    half = q // 2
    for i in range(half):
        print("in f%d %d %d" % (i, rng.randint(500000, 1000000), rng.randint(1, 9)))
    for i in range(q - half):
        print("spoil %d" % rng.randint(1, 1000))
else:
    items = ["hay", "oats", "bran"] if q < 100 else ["f%d" % i for i in range(q // 40 + 1)]
    top = 8 if kind == "tight" else 1000000
    big = 1000 if kind == "big" else 5
    for _ in range(q):
        r = rng.randint(1, 100)
        if r <= 45:
            print("in %s %d %d" % (rng.choice(items), rng.randint(1, top), rng.randint(1, big)))
        elif r <= 70:
            print("use %s %d" % (rng.choice(items), rng.randint(1, big * 2 if big < 1000 else 1000)))
        elif r <= 82:
            print("spoil %d" % rng.randint(1, top))
        else:
            print("stock " + rng.choice(items))
