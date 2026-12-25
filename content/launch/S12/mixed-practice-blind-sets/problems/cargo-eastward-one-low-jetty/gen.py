import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


def perm(n):
    p = list(range(1, n + 1))
    rng.shuffle(p)
    return p


n, mode = A[1], A[2]
big = n > 100
X = 10**6 if big or mode == "far" else 60
x = sorted(rng.sample(range(X + 1), n))
rt = 10**6 if mode in ("far", "big") else 30
ft = 10**9 if mode in ("far", "big") else 30
h = arr(n, 1, 5)
r = arr(n, 1, rt)
f = arr(n, 0, ft)
if mode == "same":
    h = [7] * n
elif mode == "up":
    h = list(range(1, n + 1))
elif mode == "down":
    h = list(range(n, 0, -1))
    f = arr(n, 0, 3)
elif mode == "spread":
    h = arr(n, 1, 10**9)
elif mode == "saw":
    h = [(i % 7) + 1 for i in range(n)]
    f = arr(n, 0, 3)
elif mode == "cheap":
    f = [0] * n
    r = [max(1, rt - i * (rt - 1) // n - rng.randint(0, 2)) for i in range(n)]
    h = arr(n, 1, max(2, n // 3))
elif mode == "big":
    h = sorted(arr(n, 1, 10**9))
    for _ in range(n // 10):
        a, b = rng.randrange(n), rng.randrange(n)
        h[a], h[b] = h[b], h[a]
elif mode == "far":
    h = perm(n)
print(n)
for row in (x, h, r, f):
    print(*row)
