import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, total, kind = A[1], A[2], A[3]
if kind.startswith("two"):
    n = 2
    kind = kind[3:] or "rand"
elif kind.startswith("three"):
    n = 3
    kind = kind[5:] or "rand"
sizes = [1] * n
extra = total - n
if kind == "lopsided":
    sizes[rng.randrange(n)] += extra
else:
    for i in range(n):
        sizes[i] += extra // n
    for i in range(extra % n):
        sizes[i] += 1
K = 3
if kind == "rand" or kind == "lopsided":
    K = rng.choice([2, 3, 4])
elif kind == "many":
    K = 100000
elif kind == "two_values":
    K = 2
print(n)
for i, size in enumerate(sizes):
    print(size)
    x = rng.randint(1, 3)
    y = rng.randint(1, 3)
    for j in range(size):
        c = rng.randint(1, K)
        m = rng.randint(1, K)
        v = rng.randint(1, 1000000 if total > 100 else 30)
        if kind == "trap":
            u = rng.random()
            if u < 0.4:
                c = x
                v = rng.randint(1, 8)
            elif u < 0.8:
                m = y
                v = rng.randint(1, 8)
            else:
                c, m = rng.randint(1, 6), rng.randint(1, 6)
                v = rng.randint(5, 30)
        if kind == "onecolour":
            c = 7
        if kind == "cross":
            if i % 2 == 0:
                c, m = (1, j + 1) if j % 2 else (j + 2, 1)
                v = j + 1
            else:
                c, m = (1, 1) if j % 3 == 0 else ((1, j) if j % 3 == 1 else (j + 1, 1))
        print(c, m, v)
