import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, w, kind = A[1], A[2], A[3]
lo = rng.randint(0, w)
hi = rng.randint(lo, w)
big = 10**9
if kind == "small":
    v = arr(n, -9, 9)
elif kind == "random":
    v = arr(n, -big, big)
    lo = rng.randint(0, w // 2)
    hi = max(lo, rng.randint(w // 2, w))
elif kind == "positive":
    v = arr(n, big - 1000, big)
    lo, hi = w // 3, max(w // 3, w - 1)
elif kind == "negative":
    v = arr(n, -big, -big + 1000)
    lo = max(1, w - 2)
    hi = w
elif kind == "exact":
    v = arr(n, -20, 20)
    lo = hi = rng.randint(0, w)
elif kind == "equal":
    v = [rng.choice([-5, 5])] * n
elif kind == "spikes":
    v = [rng.randint(50, 99) if rng.random() < 0.25 else rng.randint(1, 5) for _ in range(n)]
    lo, hi = 0, max(1, w // 2)
elif kind == "rising":
    v = [i + 1 for i in range(n)]
    lo, hi = 1, max(1, w // 2)
else:
    v = [(1 if i % 2 else -1) * rng.randint(1, big) for i in range(n)]
    lo = hi = max(1, w // 2)
print(n, w, lo, hi)
print(*v)
