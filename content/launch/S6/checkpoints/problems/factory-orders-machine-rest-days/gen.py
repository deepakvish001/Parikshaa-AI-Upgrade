import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

mode = A[1]
if mode == 0:
    n = rng.randint(1, 10)
    p = rng.randint(2, 5)
    print(n, p)
    for _ in range(n):
        print(rng.randint(1, 9), rng.randint(1, 20))
elif mode == 1:
    n = 50000
    p = rng.randint(2, 50)
    print(n, p)
    for _ in range(n):
        print(rng.randint(1, 60000), rng.randint(1, 10**9))
else:
    n = 50000
    p = 10**9
    print(n, p)
    for i in range(n):
        print(n, 10**9 - i)
