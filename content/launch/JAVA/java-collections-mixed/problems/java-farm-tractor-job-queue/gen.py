import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
print(q)
if kind == "big":
    half = q // 2
    for i in range(half):
        print("add j%05d %d" % (i, rng.randint(0, 1000)))
    for i in range(q - half):
        if i % 10 == 0:
            print("run")
        else:
            print("change j%05d %d" % (rng.randrange(half), rng.randint(0, 1000)))
else:
    names = ["plough", "sow", "haul", "mow", "spray"] if q < 100 else ["j%d" % i for i in range(q // 6)]
    hi = 2 if kind == "ties" else 1000
    for _ in range(q):
        r = rng.randint(1, 100)
        if r <= 36:
            print("add %s %d" % (rng.choice(names), rng.randint(0, hi)))
        elif r <= 46:
            print("cancel " + rng.choice(names))
        elif r <= 62:
            print("change %s %d" % (rng.choice(names), rng.randint(0, hi)))
        elif r <= 82:
            print("run")
        elif r <= 94:
            print("done %d" % rng.randint(1, max(1, q // 5)))
        else:
            print("poke")
