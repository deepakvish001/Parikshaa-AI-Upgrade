import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, m, kind = A[1], A[2], A[3]
print(n, m)
if kind == "same":
    cards = [rng.randint(-9, 9)] * n
    mult = [rng.randint(-9, 9)] * m
elif kind == "zero":
    cards = arr(n, -1, 1)
    mult = arr(m, -1, 1)
elif kind == "small":
    cards = arr(n, -10, 10)
    mult = arr(m, -10, 10)
elif kind == "positive":
    cards = arr(n, 1, 20)
    mult = arr(m, 1, 20)
elif kind == "hidden":
    cards = arr(n, -3, 3)
    cards[rng.randrange(n)] = 100
    mult = sorted(arr(m, 1, 20))
elif kind == "sorted":
    cards = sorted(arr(n, -10000, 10000))
    mult = sorted(arr(m, -10000, 10000))
elif kind == "max":
    cards = [rng.choice((10000, 9999)) for _ in range(n)]
    mult = [10000] * m
elif kind == "neg":
    cards = arr(n, -10000, -9000)
    mult = arr(m, -10000, -9000)
else:
    cards = arr(n, -10000, 10000)
    mult = arr(m, -10000, 10000)
print(*cards)
print(*mult)
