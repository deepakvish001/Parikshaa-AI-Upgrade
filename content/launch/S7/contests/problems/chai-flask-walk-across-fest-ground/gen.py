import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


r, c, kind = A[1], A[2], A[3]
big = 10**9
if kind == "small":
    h = rng.randint(3, 15)
    s = rng.randint(1, h)
    g = [arr(c, -9, 7) for _ in range(r)]
elif kind == "harsh":
    h = rng.randint(5, 20)
    s = rng.randint(1, h)
    g = [arr(c, -20, 9) for _ in range(r)]
elif kind == "capped":
    h = rng.randint(4, 8)
    s = h
    g = [arr(c, -5, 12) for _ in range(r)]
elif kind == "random":
    h = big
    s = rng.randint(1, big)
    g = [arr(c, -big, big) for _ in range(r)]
elif kind == "warm":
    h = big
    s = big - 5
    g = [arr(c, big - 1000, big) for _ in range(r)]
elif kind == "cold":
    h = big
    s = 1
    g = [arr(c, -big, -big + 1000) for _ in range(r)]
elif kind == "drain":
    h = big
    s = 500000
    g = [arr(c, -1000, 900) for _ in range(r)]
elif kind == "waves":
    h = 1000
    s = 1000
    g = [[900 if (i + j) % 7 == 0 else -rng.randint(1, 200) for j in range(c)] for i in range(r)]
else:
    h = 100
    s = 50
    g = [arr(c, -3, 3) for _ in range(r)]
print(r, c, s, h)
for line_ in g:
    print(*line_)
