import sys
from functools import lru_cache
from math import comb

sys.setrecursionlimit(20000)


@lru_cache(maxsize=None)
def f(a, b):
    if a == 0:
        return 1 if b == 0 else 0
    total = 0
    for i in range(1, a + 1):
        for j in range(1, b + 1):
            total += comb(a - 1, i - 1) * comb(b, j) * f(a - i, b - j)
    return total % 1000000007


a, b = map(int, sys.stdin.read().split())
print(f(a, b))
