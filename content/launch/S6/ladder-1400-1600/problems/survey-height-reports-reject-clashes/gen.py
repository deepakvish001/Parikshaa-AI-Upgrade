import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


kind, n, q = A[1], A[2], A[3]
print(n, q)
if kind == "chain":
    for i in range(1, n):
        print(1, i, i + 1, rng.randint(-1000000, 1000000))
    for _ in range(q - n + 1):
        print(2, 1, rng.randint(max(1, n - 5), n))
else:
    high = arr(n, -10, 10)
    for _ in range(q):
        a, b = rng.randint(1, n), rng.randint(1, n)
        if rng.random() < (0.6 if kind == "mixed" else 0.95):
            wrong = rng.choice([0, 0, 0, 1])
            print(1, a, b, high[b - 1] - high[a - 1] + wrong)
        else:
            print(2, a, b)
