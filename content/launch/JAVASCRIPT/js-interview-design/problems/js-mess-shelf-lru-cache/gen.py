import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, names, cap, top, kind = A[1], A[2], A[3], A[4], A[5]
print(q)
print(cap, max(1, cap - 1) if kind != "same" else cap)
pool = ["j" + str(i) for i in range(names)]
for i in range(q):
    s = 1 if kind == "one" else rng.randint(1, 2)
    r = rng.randint(1, 100)
    name = rng.choice(pool)
    if kind == "fill":
        s = 1
        if i < q // 2:
            r, name = 1, "j" + str(i)
        else:
            r, name = 70, "j" + str(rng.randint(0, q // 2))
            if i == q - 1:
                r = 1
    if r <= {"peek": 40, "big": 60}.get(kind, 50):
        size = rng.randint(1, top)
        if kind == "big" and rng.randint(1, 8) == 1:
            size = cap + rng.randint(0, 2)
        if kind == "fill":
            size = cap if i == q - 1 else 1
        print("put", s, name, 0 if kind == "fill" else rng.choice([0, rng.randint(0, 10 ** 9)]), max(1, min(size, 10 ** 9)))
    elif r <= (90 if kind == "peek" else 65):
        print("peek", s, name)
    else:
        print("get", s, name)
