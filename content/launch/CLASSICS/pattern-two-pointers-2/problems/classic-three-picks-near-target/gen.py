import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
if kind == "small":
    s = arr(n, -10, 10)
    t = rng.randint(-35, 35)
elif kind == "equal":
    v = rng.randint(-5, 5)
    s = [v] * n
    t = rng.randint(-20, 20)
elif kind == "tie":
    s = [2 * rng.randint(-8, 8) for _ in range(n)]
    t = 2 * rng.randint(-10, 10) + 1
elif kind == "far":
    s = arr(n, -100, 100)
    t = rng.choice([-1, 1]) * 3 * 10**9
elif kind == "big":
    s = [rng.choice([-1, 1]) * rng.randint(9 * 10**8, 10**9) for _ in range(n)]
    t = rng.choice([-1, 1]) * rng.randint(27 * 10**8, 3 * 10**9)
elif kind == "huge":
    s = [rng.randint(9 * 10**8, 10**9) for _ in range(n)]
    t = 3 * 10**9
elif kind == "wide":
    s = arr(n, -10**9, 10**9)
    t = rng.randint(-10**9, 10**9)
else:
    s = [3 * rng.randint(-3 * 10**8, 3 * 10**8) for _ in range(n)]
    t = 1
print(n, t)
print(*s)
