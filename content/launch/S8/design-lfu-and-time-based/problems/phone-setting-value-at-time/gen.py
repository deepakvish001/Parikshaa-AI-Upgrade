import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

mode = A[1]
if mode == "anti":
    q = 40000
    print(q)
    for i in range(q // 2):
        print("S", 1, i + 2, i % 1000)
    for i in range(q // 2):
        print("G", 1, rng.randint(1, 30000))
else:
    q, keys, big = A[2], A[3], A[4]
    print(q)
    now = 0
    for i in range(q):
        k = rng.randint(1, keys)
        if rng.random() < 0.5:
            now += rng.randint(1, big)
            print("S", k, now, rng.randint(0, 1000))
        else:
            print("G", k, rng.randint(1, now + big))
