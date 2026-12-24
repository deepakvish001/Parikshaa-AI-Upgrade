import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, kind = A[1], A[2], A[3]
print(n, m)
p = list(range(1, n + 1))
rng.shuffle(p)
for i in range(m):
    if kind == "big" and i + 1 < n:
        print(p[rng.randint(0, i)], p[i + 1])
    else:
        print(rng.randint(1, n), rng.randint(1, n))
