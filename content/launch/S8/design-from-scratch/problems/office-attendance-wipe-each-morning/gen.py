import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, ids, mode = A[1], A[2], A[3]
pool = [rng.randint(1, 10**6) for _ in range(ids)]
print(q)
for i in range(q):
    r = rng.random()
    if mode == "days":
        if i == 0:
            print("punch", pool[0], 5)
        else:
            print("newday" if r < 0.9 else "present")
        continue
    if i == q - 1:
        print("present")
    elif r < 0.45:
        print("punch", rng.choice(pool), rng.randint(0, 1439))
    elif r < 0.75:
        print("when", rng.choice(pool))
    elif r < 0.85:
        print("present")
    else:
        print("newday")
