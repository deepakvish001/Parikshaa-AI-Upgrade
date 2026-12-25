import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
if kind == "equalrest":
    mix = arr(n, 1, 9)
    rest = [rng.randint(1, 9)] * n
elif kind == "two":
    mix = [rng.choice([1, 9]) for _ in range(n)]
    rest = [rng.choice([1, 9]) for _ in range(n)]
elif kind == "against":
    mix = arr(n, 1, 1000)
    rest = [max(1, 1001 - m - rng.randint(0, 50)) for m in mix]
elif kind == "distinct":
    rest = [(i % 1000) + 1 for i in range(n)]
    mix = arr(n, 1, 1000)
elif kind == "max":
    mix = [1000] * n
    rest = arr(n, 1, 1000)
elif kind == "tail":
    mix = arr(n, 1, 3)
    rest = arr(n, 900, 1000)
else:
    hi = 20 if n <= 10 else 1000
    mix = arr(n, 1, hi)
    rest = arr(n, 1, hi)
busy = 0
need = 0
for s, m in sorted(zip(rest, mix), reverse=True):
    busy += m
    need = max(need, busy + s)
if kind == "exact":
    D = need
elif kind == "late":
    D = max(1, need - 1)
elif n > 10:
    D = min(2 * 10**9, need + rng.randint(0, 10**6))
else:
    D = max(1, need + rng.randint(-3, 15))
print(n, D)
print(*mix)
print(*rest)
