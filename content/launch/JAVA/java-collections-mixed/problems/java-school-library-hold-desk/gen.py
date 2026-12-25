import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
print(q)
if kind == "big":
    half = q // 2
    for i in range(half):
        print("b m%05d hit" % i)
    for i in range(q - half):
        j = half - 1 - rng.randrange(half // 4)
        if i % 50 == 0:
            print("w hit")
        else:
            print("b m%05d hit" % j)
else:
    members = ["om", "uma", "raj", "tia"] if q < 100 else ["m%d" % i for i in range(q // 20)]
    titles = ["a", "b", "c", "d", "e"] if q < 100 else ["t%d" % i for i in range(q // 100 + 4)]
    for _ in range(q):
        r = rng.randint(1, 100)
        m, t = rng.choice(members), rng.choice(titles)
        if kind == "queue":
            t = rng.choice(titles[:2])
        if r <= (6 if kind == "queue" else 16):
            print("c " + t)
        elif r <= 56:
            print("b %s %s" % (m, t))
        elif r <= 70:
            print("r %s %s" % (m, t))
        elif r <= 82:
            print("x %s %s" % (m, t))
        elif r <= 90:
            print("l " + m)
        else:
            print("w " + t)
