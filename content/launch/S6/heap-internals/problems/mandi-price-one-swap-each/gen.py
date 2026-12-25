import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, hi, mode = A[1], A[2], A[3]
price = arr(n, 1, hi)
if mode == "down":
    price.sort(reverse=True)
elif mode == "up":
    price.sort()
print(n)
print(*price)
