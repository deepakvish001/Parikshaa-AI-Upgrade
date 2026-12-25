import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, q, kind = A[1], A[2], A[3]
big = n > 1000
if kind == "random":
    P = rng.randint(0, 6)
    h = arr(n, 0, 8)
    xs = 4
elif kind == "flat":
    P = rng.randint(0, 2)
    h = [5] * n
    xs = 2
elif kind == "down":
    P = rng.randint(0, 3)
    h = [10 * (n - i) for i in range(n)]
    xs = 12
elif kind == "exact":
    P = 3
    h = [3 * rng.randint(0, 3) for _ in range(n)]
    xs = 3
elif kind == "wall":
    P = 0
    h = [2 * i for i in range(n)]
    xs = 3
elif kind == "open":
    P = 1000000
    h = arr(n, 0, 1000000)
    xs = 1000
else:  # long: the belt is almost one long run
    P = rng.randint(1, 5)
    h = [1000000 - 2 * i for i in range(n)]
    xs = 6
print(n, q, P)
print(*h)
for _ in range(q):
    if rng.random() < 0.4:
        l = rng.randint(1, n)
        r = l
    else:
        l, r = sorted(arr(2, 1, n))
    x = rng.randint(-xs, xs)
    if kind == "exact":
        x = 3 * rng.randint(-1, 1)
    print(l, r, x)
