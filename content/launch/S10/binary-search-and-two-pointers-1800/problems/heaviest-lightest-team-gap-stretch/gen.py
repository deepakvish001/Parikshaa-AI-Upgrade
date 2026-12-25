import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind, tmode, dmode = A[1], A[2], A[3], A[4]
top = 100000
if kind == "random":
    w = arr(n, 1, top)
elif kind == "small":
    w = arr(n, 1, 6)
elif kind == "two":
    w = [rng.choice([2, 9]) for _ in range(n)]
elif kind == "equal":
    w = [rng.randint(1, top)] * n
elif kind == "sorted":
    w = sorted(arr(n, 1, top))
elif kind == "reversed":
    w = sorted(arr(n, 1, top), reverse=True)
elif kind == "near":
    w = arr(n, top - 20, top)
elif kind == "spikes":
    w = [top if rng.random() < 0.02 else 1 for _ in range(n)]
else:
    w = [rng.choice([1, top]) for _ in range(n)]
if tmode == "one":
    t = 1
elif tmode == "full":
    t = n
elif tmode == "half":
    t = max(1, n // 2)
elif tmode == "few":
    t = min(n, rng.randint(2, 5))
else:
    t = rng.randint(1, n)
spread = (max(w) - min(w)) * t
if dmode == "zero":
    d = 0
elif dmode == "huge":
    d = 10**10
elif dmode == "tight":
    d = rng.randint(0, spread // 3 + 1)
else:
    d = rng.randint(spread // 3, spread + 1)
print(n, t, min(d, 10**10))
print(*w)
