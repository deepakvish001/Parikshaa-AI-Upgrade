import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, kind = A[1], A[2]


def case():
    big = 10**9
    while True:
        if kind == "tiny":
            a, b, c, d = [rng.randint(1, 8) for _ in range(4)]
        elif kind == "small":
            a, b, c, d = [rng.randint(1, 60) for _ in range(4)]
        elif kind == "close":
            b, d = rng.randint(2, 60), rng.randint(2, 60)
            a = rng.randint(1, 120)
            c = a * d // b + 1
        elif kind == "exact":
            a, b = rng.randint(1, 20), rng.randint(1, 20)
            c, d = a * 10 + 1, b * 10
        elif kind == "large":
            a, b, c, d = [rng.randint(1, big) for _ in range(4)]
        elif kind == "narrow":
            b = rng.randint(big // 2, big - 1)
            a = rng.randint(1, big - 2)
            d = b + rng.randint(-3, 3)
            d = max(1, min(big, d))
            c = a * d // b + 1
        elif kind == "fib":
            x, y = 1, 1
            while x + y <= big:
                x, y = y, x + y
            j = rng.randint(0, 5)
            a, b, c, d = y - j, x, y - j + 1, x
        elif kind == "deep":
            n = rng.randint(big - 2000, big)
            a, b, c, d = 1, n, 1, n - 1
        else:
            n = rng.randint(big - 2000, big)
            a, b, c, d = n - 1, 1, n, 1
            if rng.random() < 0.7:
                a, b, c, d = n - 1, n, n, n + 1 if n < big else n
        if 1 <= min(a, b, c, d) and max(a, b, c, d) <= big and a * d < c * b:
            return a, b, c, d


print(t)
for i in range(t):
    print(*case())
