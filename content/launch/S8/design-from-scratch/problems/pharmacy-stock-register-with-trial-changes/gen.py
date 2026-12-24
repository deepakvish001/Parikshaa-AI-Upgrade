import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, meds, mode = A[1], A[2], A[3]
top = 9 if mode == "small" else 10**9
print(q)
for i in range(q):
    if mode == "flip":
        if i == q - 1:
            print("stocked")
        else:
            print("begin" if i % 2 == 0 else "rollback")
        continue
    r = rng.random()
    med = rng.randint(1, meds)
    if i == q - 1:
        print("stocked")
    elif r < 0.25:
        print("set", med, rng.randint(0, top))
    elif r < 0.35:
        print("remove", med)
    elif r < 0.55:
        print("get", med)
    elif r < 0.62:
        print("stocked")
    elif r < 0.78:
        print("begin")
    elif r < 0.89:
        print("rollback")
    else:
        print("commit")
