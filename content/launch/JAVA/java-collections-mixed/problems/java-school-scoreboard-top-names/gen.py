import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
print(q)
if kind == "big":
    half = q // 2
    for i in range(half):
        print("add p%05d %d" % (i, rng.randint(-1000, 1000)))
    for i in range(q - half):
        print("top %d" % rng.randint(1, 5))
else:
    pool = ["ana", "bo", "cy", "dev", "eli"] if q < 100 else ["p%d" % i for i in range(q // 8)]
    for _ in range(q):
        r = rng.randint(1, 100)
        if r <= 45:
            pts = rng.choice([0, 1, -1, 5]) if kind == "ties" else rng.randint(-1000, 1000)
            print("add %s %d" % (rng.choice(pool), pts))
        elif r <= 58:
            print("drop " + rng.choice(pool))
        elif r <= 68:
            print("score " + rng.choice(pool))
        elif r <= 86:
            print("top %d" % rng.randint(1, 5))
        else:
            print("last")
