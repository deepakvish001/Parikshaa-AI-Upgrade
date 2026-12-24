import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, gap = A[1], A[2]
a = rng.randint(1, 20)
b = rng.randint(a, 6 * a)
c = rng.randint(b, 4 * b)
days, d = [], 0
for _ in range(n):
    d += rng.randint(1, gap)
    days.append(d)
print(n, a, b, c)
print(*days)
