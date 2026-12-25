import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
print(n, q)
top = 8 if n < 30 else 100
for _ in range(n):
    stunt = kind == "stunt" or (kind != "plain" and rng.random() < 0.6)
    rate = 1000 if kind == "big" else rng.randint(1, top if n < 30 else 1000)
    if kind == "big":
        print("S", rate, 100, 100)
    elif stunt:
        print("S", rate, rng.randint(0, top), rng.randint(0, top))
    else:
        print("C", rate)
for _ in range(q):
    print(rng.randint(1, n), 100 if kind == "big" else rng.randint(1, 5 if n < 30 else 100))
