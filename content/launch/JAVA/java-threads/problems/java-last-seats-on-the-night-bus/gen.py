import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seats, q, kind = A[1], A[2], A[3]
print(seats, q)
rush = 0
for i in range(q):
    r = rng.random()
    if kind == "tight" or (kind != "calm" and r < 0.35 and rush < 100):
        if kind == "tight" and (i % 2 or rush >= 100):
            print(2, rng.randint(1, max(1, seats // 2)))
            continue
        rush += 1
        m = 4 if kind == "tight" else rng.randint(2, 4)
        print(3, m, rng.randint(max(1, seats // 3), seats) if kind == "tight" else rng.randint(1, max(1, seats // 2)))
    elif r < 0.7:
        print(1, rng.randint(1, max(1, seats // 3 if kind != "calm" else 3)))
    else:
        print(2, rng.randint(1, max(1, seats // 3 if kind != "calm" else 3)))
