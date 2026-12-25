import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


kind = A[1]
n = A[2]
if kind == "tiny":
    xs = sorted(rng.sample(range(0, 2 * n + 2), n))
    vs = arr(n, -6, 9)
elif kind == "even":
    step = rng.randint(1, 5)
    xs = [i * step for i in range(n)]
    vs = arr(n, -10, 10) if n < 100 else arr(n, -10**7, 10**7)
elif kind == "rich":
    step = rng.randint(1, 3)
    xs = [i * step for i in range(n)]
    vs = arr(n, 9990000, 10**7)
elif kind == "poor":
    xs = sorted(rng.sample(range(0, 10**9), n))
    vs = arr(n, -10**7, -1)
elif kind == "dense":
    xs = sorted(rng.sample(range(0, 3 * n), n))
    vs = arr(n, -10**7, 10**7) if n > 100 else arr(n, -10, 20)
elif kind == "positive":
    xs = sorted(rng.sample(range(0, 3 * n), n))
    vs = arr(n, 1, 10**7) if n > 100 else arr(n, 1, 20)
elif kind == "bait":
    xs = sorted(rng.sample(range(0, 2 * n + 4), n))
    vs = [rng.randint(30, 60) if rng.random() < 0.2 else rng.randint(1, 9) for _ in range(n)]
elif kind == "doubling":
    gap = 1
    xs = [0]
    while len(xs) < n:
        nxt = xs[-1] + gap
        if nxt > 10**9:
            break
        xs.append(nxt)
        r = rng.random()
        if r < 0.3 and gap < 10**6:
            gap *= 2
    n = len(xs)
    vs = arr(n, -5, 30)
else:
    xs = sorted(rng.sample(range(0, 10**9), n))
    vs = arr(n, -100, 10**7)
print(n)
print(*xs)
print(*vs)
