import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
if kind == "random":
    h = rng.randint(0, 12)
    w = arr(n, 1, 12)
    c = rng.randint(0, 30)
elif kind == "two":
    h = 5
    w = [rng.choice([5, 6]) for _ in range(n)]
    c = rng.randint(0, 6 * n)
elif kind == "equal":
    h = 4
    w = [4] * n
    c = rng.choice([0, 4, 8, 4 * n])
elif kind == "nohead":
    h = 0
    w = arr(n, 1, 9)
    c = rng.randint(0, 4 * n)
elif kind == "sorted":
    w = sorted(arr(n, 1, 20))
    if rng.random() < 0.5:
        w.reverse()
    h = rng.randint(1, 20)
    c = rng.randint(0, 60)
elif kind == "big":
    w = arr(n, 1, 10000)
    h = rng.randint(1000, 9000)
    c = rng.randint(10**5, 3 * 10**8)
elif kind == "spikes":
    h = 5000
    w = [10000 if rng.random() < 0.02 else rng.randint(1, 5000) for _ in range(n)]
    c = rng.randint(10**5, 10**6)
elif kind == "all":
    w = arr(n, 9000, 10000)
    h = 10000
    c = 10**9
else:
    w = list(range(1, 10001))
    w = [w[i % 10000] for i in range(n)]
    w.reverse()
    h = 10000
    c = 10**9
print(n, c, h)
print(*w)
