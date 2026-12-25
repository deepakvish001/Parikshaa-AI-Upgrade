import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, mode = A[1], A[2]
if mode == "many":
    k, p = n // 2, 10**9
    print(n, k, p)
    for i in range(n):
        print(0, rng.randint(1, 10**4))
else:
    k = rng.randint(1, 3 if n < 100 else 200)
    p = rng.randint(0, 6 if n < 100 else 20000)
    print(n, k, p)
    t = 0
    for i in range(n):
        t += rng.randint(0, 3 if n < 100 else 60)
        print(t, rng.randint(1, 9 if n < 100 else 10**4))
