import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
big = 10**9
if kind == "small":
    gap = rng.randint(1, 4)
    p = arr(n, 1, 9)
elif kind == "equal":
    gap = rng.randint(1, 3)
    p = [rng.choice([3, 3, 5])] * n
elif kind == "edge":
    gap = rng.randint(1, 3)
    p = [1 + gap * rng.randint(0, 3) for _ in range(n)]
elif kind == "random":
    gap = rng.randint(1, big // 100)
    p = arr(n, 1, big)
elif kind == "spread":
    gap = 1
    p = rng.sample(range(1, big), n)
elif kind == "wide":
    gap = big
    p = arr(n, 1, big)
elif kind == "cluster":
    gap = 1000
    p = arr(n // 2, 500, 1000) + arr(n - n // 2, 1, big)
    rng.shuffle(p)
else:
    gap = 500000000
    p = arr(n, 1, big)
print(n, gap)
print(*p)
