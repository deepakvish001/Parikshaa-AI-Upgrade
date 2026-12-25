import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
names = ["a", "b", "c"] if kind != "many" else ["t%d" % i for i in range(300)]
ops = []
photos = 0
for _ in range(q):
    r = rng.randint(1, 100)
    if kind == "add":
        r = rng.choice([1, 1, 1, 70])
    if kind == "drain":
        r = rng.choice([1, 45, 45, 70, 85])
    if r <= 35:
        ops.append("add " + rng.choice(names))
    elif r <= 55:
        ops.append("remove " + rng.choice(names))
    elif r <= 68:
        ops.append("photo")
        photos += 1
    elif r <= 80:
        ops.append("now %d" % rng.randint(1, 8 if q < 50 else 400))
    elif r <= 93:
        ops.append("old %d %d" % (rng.randint(1, photos + 1), rng.randint(1, 8)))
    else:
        ops.append("poke")
print(q)
print(*ops, sep="\n")
