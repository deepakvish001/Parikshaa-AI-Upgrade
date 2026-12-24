import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, k, hi, block = A[1], A[2], A[3], A[4]
x, y = [], []
for i in range(n):
    good = (i // block) % 2 if block else rng.randint(0, 1)
    big, small = rng.randint(hi // 2, hi), rng.randint(0, hi // 5)
    x.append(small if good else big)
    y.append(big if good else small)
print(n, k)
print(*x)
print(*y)
