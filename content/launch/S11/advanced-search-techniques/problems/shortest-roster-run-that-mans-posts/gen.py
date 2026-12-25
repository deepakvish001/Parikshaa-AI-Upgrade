import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
if kind == "small":
    m = rng.randint(1, min(n + 2, 7))
    s, r = arr(n, 1, 9), arr(m, 1, 9)
elif kind == "easy":
    m = rng.randint(1, max(1, n // 2))
    s, r = arr(n, 1, 6), arr(m, 1, 4)
elif kind == "equal":
    m = rng.randint(1, n)
    s, r = arr(n, 1, 3), arr(m, 1, 3)
elif kind == "middle":
    m = rng.randint(3, max(3, n // 2 + 2))
    s = [rng.choice([1, 2, 2, 2, 9]) for _ in range(n)]
    r = [1, 9] + [rng.choice([2, 5, 8]) for _ in range(m - 2)]
elif kind == "big":
    m = rng.randint(n // 4, n // 2)
    s, r = arr(n, 1, 10**9), arr(m, 1, 10**9)
elif kind == "half":
    m = n // 2
    s, r = arr(n, 500000000, 10**9), arr(m, 1, 10**9)
elif kind == "whole":
    m = n
    s = arr(n, 1, 10**9)
    r = s[:]
    rng.shuffle(r)
elif kind == "none":
    m = n // 2
    s, r = arr(n, 1, 10**9 - 1), arr(m, 1, 10**9)
    r[rng.randrange(m)] = 10**9
elif kind == "tail":
    m = n // 2
    r = [10**9] * m
    s = [1] * (n - m) + [10**9] * m
else:
    m = n // 2
    r = sorted(arr(m, 1, 10**9))
    s = sorted(arr(n, 1, 10**9), reverse=kind == "down")
    r = [x // 2 + 1 for x in r]
print(n, len(r))
print(*s)
print(*r)
