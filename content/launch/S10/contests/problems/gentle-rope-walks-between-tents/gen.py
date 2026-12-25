import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, v, kind = A[1], A[2], A[3]
if kind == "random":
    h = arr(n, 0, v)
elif kind == "equal":
    h = [rng.randint(0, v)] * n
elif kind == "up":
    start = rng.randint(0, v)
    h = [start + i for i in range(n)]
elif kind == "down":
    start = rng.randint(0, v)
    h = [start + n - 1 - i for i in range(n)]
elif kind == "steep":
    h = [2 * i for i in range(n)]
elif kind == "steepdown":
    h = [2 * (n - 1 - i) for i in range(n)]
elif kind in ("walk1", "walk2", "walk3"):
    s = int(kind[-1])
    h = [min(10**6, v)]
    for _ in range(n - 1):
        h.append(min(10**6, max(0, h[-1] + rng.randint(-s, s))))
elif kind == "zigzag":
    h = [v if i % 2 else 0 for i in range(n)]
elif kind == "tent":
    h = [min(i, n - 1 - i) for i in range(n)]
elif kind == "saw":
    h = [i % max(1, v) for i in range(n)]
elif kind == "diag":
    # many tents share h + i or h - i
    h = []
    keys = [rng.randint(n, n + v) for _ in range(3)]
    for i in range(n):
        k = rng.choice(keys)
        h.append(k - i if rng.random() < 0.6 else max(0, k - n + i))
else:  # spikes
    h = [0] * n
    for _ in range(max(1, n // 50)):
        h[rng.randrange(n)] = rng.randint(0, v)
print(n)
print(*h)
