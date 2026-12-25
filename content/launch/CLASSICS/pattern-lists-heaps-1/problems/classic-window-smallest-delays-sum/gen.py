import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
if kind == "full":
    m, x = n // 2 + 1, n // 2 + 1
elif kind == "half":
    m = max(1, n // 2)
    x = max(1, m // 2)
elif kind == "one":
    m, x = rng.randint(1, n), 1
elif kind == "whole":
    m = n
    x = rng.randint(1, n)
elif kind == "narrow":
    m = min(n, rng.randint(2, 6))
    x = rng.randint(1, m)
else:
    m = rng.randint(1, n)
    x = rng.randint(1, m)
style = A[3]
if style == "two":
    a = [rng.choice([3, 7]) for _ in range(n)]
elif style == "few":
    a = arr(n, 0, 4)
elif style == "up":
    a = sorted(arr(n, 0, 10**9))
elif style == "down":
    a = sorted(arr(n, 0, 10**9), reverse=True)
elif style == "huge":
    a = arr(n, 10**9 - 1000, 10**9)
else:
    a = arr(n, 0, 10**9)
print(n, m, x)
print(*a)
