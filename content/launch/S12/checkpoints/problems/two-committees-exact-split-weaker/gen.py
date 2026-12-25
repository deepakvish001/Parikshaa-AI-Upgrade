import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
n, k, m = A[2], A[3], A[4]
def pair(i):
    if kind == "big":
        return rng.randint(m - m // 10, m), rng.randint(m - m // 10, m)
    if kind == "close":
        x = rng.randint(1, m)
        return x, max(0, min(10**9, x + rng.randint(-2, 2)))
    if kind == "opposite":
        x = rng.randint(0, m)
        return x, m - x
    if kind == "lopsided":
        return rng.randint(0, m), rng.randint(0, max(1, m // 50))
    if kind == "whale":
        if i == 0:
            return m, m
        return rng.randint(0, m // 100 + 1), rng.randint(0, m // 100 + 1)
    if kind == "same":
        return m, m
    return rng.randint(0, m), rng.randint(0, m)
print(n, k)
for i in range(n):
    print(*pair(i))
