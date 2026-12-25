import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
print(n, q)
for i in range(n):
    if kind == "climb":
        a, b, c = 100, 0, 0
    elif kind == "hard":
        a = 1
        b = 0 if i == 0 else rng.randint(40, 99)
        c = 99 - b
    elif kind == "stay":
        a, b, c = rng.randint(1, 10), 0 if i == 0 else rng.randint(0, 5), rng.randint(0, 5)
    elif kind == "reset":
        a = rng.randint(1, 50)
        b, c = 0, 100 - a
    elif kind == "down":
        a = rng.randint(1, 50)
        b, c = 0 if i == 0 else 100 - a, 0
    else:
        a = rng.randint(1, 100)
        b = 0 if i == 0 else rng.randint(0, 100 - a)
        c = rng.randint(0, 100 - a - b)
    print(a, b, c)
for k in range(q):
    if k % 2 == 0 and n > 1000:
        s, t = rng.randint(0, n // 20), rng.randint(n - n // 20, n)
    else:
        s = rng.randint(0, n - 1)
        t = rng.randint(s + 1, n)
    print(s, t)
