import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, hi, gap, mode = A[1], A[2], A[3], A[4]
print(q)
now = rng.randint(1, 5)
for i in range(q):
    now += rng.randint(0, gap)
    if mode == "half":
        g = rng.randint(1, hi) if i < q // 2 else 0
    else:
        g = rng.randint(1, hi) if rng.random() < 0.55 and i < q - 1 else 0
    print(now, g)
