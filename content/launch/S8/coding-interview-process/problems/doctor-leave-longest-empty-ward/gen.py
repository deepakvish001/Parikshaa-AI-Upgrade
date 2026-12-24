import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

day, n, mode = A[1], A[2], A[3]
print(day, n)
for i in range(n):
    if mode == "short":
        s = rng.randint(0, day - 1)
        e = min(day, s + rng.randint(1, max(1, day // n * 2)))
    elif mode == "chain":
        step = day // n
        s = i * step
        e = min(day, s + step + rng.randint(0, step))
    else:
        s = rng.randint(0, day - 1)
        e = rng.randint(s + 1, day)
    print(s, e)
