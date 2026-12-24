import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, W, widths, weight, price, shape = A[1], A[2], A[3], A[4], A[5], A[6]
print(n, W)
d = arr(n, 1, widths)
if shape == 1:
    d.sort(reverse=True)
if shape == 2:
    d.sort()
for x in d:
    print(x, rng.randint(1, weight), rng.randint(1, price))
