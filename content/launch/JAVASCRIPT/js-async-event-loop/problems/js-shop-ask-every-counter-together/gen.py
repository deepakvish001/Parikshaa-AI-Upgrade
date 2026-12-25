import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
print(n)
for i in range(n):
    delay = {"same": 5, "up": min(i, 1000), "down": max(1000 - i, 0), "two": rng.choice([1, 2])}.get(kind, rng.randint(0, 6))
    big = kind == "big"
    print("i%d" % i, 100 if big else rng.randint(1, 9), 10000 if big else rng.randint(1, 30), delay)
