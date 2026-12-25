import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

m, q, kind = A[1], A[2], A[3]
def nm(i):
    return "t" + str(i)
span = {"tie": 3, "small": 6, "mid": 40}.get(kind, 6)
print(m, q)
for i in rng.sample(range(5000), m):
    if kind == "tie":
        print(nm(i), rng.randint(0, 1), rng.randint(-1, 0))
    elif kind == "big":
        print(nm(i), rng.choice([0, 100000, 7]), rng.choice([-10**8, 10**8, 0, 5]))
    else:
        print(nm(i), rng.randint(0, 5), rng.randint(-20, 20))
if kind == "many":
    half = q // 2
    for i in range(half):
        print(1, nm(i), rng.randint(0, 2), rng.randint(-5000, 5000))
    for i in range(q - half):
        if i % 2:
            print(2, 5)
        else:
            print(1, nm(rng.randrange(half)), rng.randint(0, 2), rng.randint(-5000, 5000))
else:
    for i in range(q):
        t = rng.choice([1, 1, 1, 2, 3])
        if t == 1:
            if kind == "tie":
                p, r = rng.randint(0, 1), rng.randint(-1, 1)
            else:
                p, r = rng.randint(0, 2), rng.randint(-5000, 5000)
            print(1, nm(rng.randrange(span if kind != "big" else 2000)), p, r)
        elif t == 2:
            print(2, rng.randint(1, 5))
        else:
            print(3)
