import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, c, hi = A[1], A[2], A[3]
w = arr(n, 1, hi)
money = 0
for x in w:
    ups = [u for u in (money + x, money - x) if 0 <= u <= c]
    money = rng.choice(ups) if ups else money
print(n, c, money if A[4] else rng.randint(0, c))
print(*w)
