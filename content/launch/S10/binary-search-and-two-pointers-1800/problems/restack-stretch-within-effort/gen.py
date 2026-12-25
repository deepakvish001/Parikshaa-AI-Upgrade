import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind, emode = A[1], A[2], A[3]
top = 100000
if kind == "random":
    w = arr(n, 1, top)
elif kind == "small":
    w = arr(n, 1, 6)
elif kind == "two":
    w = [rng.choice([3, 7]) for _ in range(n)]
elif kind == "equal":
    w = [rng.randint(1, top)] * n
elif kind == "sorted":
    w = sorted(arr(n, 1, top))
elif kind == "reversed":
    w = sorted(arr(n, 1, top), reverse=True)
elif kind == "heavy":
    w = sorted(arr(n, top - 60000, top), reverse=True)
else:
    w = [top if i < n // 2 else 1 for i in range(n)]
if emode == "zero":
    e = 0
elif emode == "huge":
    e = 10**15
elif emode == "low":
    e = rng.randint(1, 3 * max(w))
else:
    e = rng.randint(1, max(1, n * n * max(w) // 16))
print(n, min(e, 10**15))
print(*w)
