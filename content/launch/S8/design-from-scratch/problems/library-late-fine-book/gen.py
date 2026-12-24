import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, pool, mode = A[1], A[2], A[3]
codes = []
for _ in range(pool):
    c = rng.randint(1, 30) if mode == "small" else rng.randint(1, 10**9)
    codes.append(c if rng.random() < 0.5 else -c)
print(q)
for i in range(q):
    r = rng.random()
    if mode == "fill":
        if i < q * 6 // 10:
            print("put", i * 7919 - 200000000, rng.randint(0, 10**9))
        else:
            print("get", rng.randrange(q * 6 // 10) * 7919 - 200000000)
        continue
    c = rng.choice(codes)
    if r < 0.45:
        print("put", c, rng.randint(0, 3) if mode == "small" else rng.randint(0, 10**9))
    elif r < 0.75:
        print("get", c)
    else:
        print("remove", c)
