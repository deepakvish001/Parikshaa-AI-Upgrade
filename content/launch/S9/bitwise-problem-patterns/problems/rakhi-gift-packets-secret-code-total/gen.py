import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
top = (1 << 30) - 1
S = None
x = rng.randint(0, top)
if kind == "small":
    a = arr(n, 0, 7)
    x = rng.randint(0, 9)
elif kind == "near":
    a = arr(n, 0, 15)
    x = rng.randint(0, 15)
    S = max(0, sum(v ^ x for v in a) + rng.choice([-2, -1, 1, 2]))
elif kind == "any":
    a = arr(n, 0, 9)
    S = rng.randint(0, 40)
elif kind == "pairs":
    a = []
    for _ in range(n // 2):
        v = rng.randint(0, 15)
        a += [v, v ^ 15]
    x = rng.randint(0, 15)
elif kind == "zeros":
    a = [0] * n
    x = rng.randint(0, 50)
elif kind == "planted":
    a = arr(n, 0, top)
elif kind == "off":
    a = arr(n, 0, top)
    S = sum(v ^ x for v in a) + rng.choice([-1, 1]) * rng.randint(1, 3)
elif kind == "many":
    a = []
    for _ in range(n // 2):
        v = rng.randint(0, top)
        a += [v, v ^ top]
elif kind == "half":
    a = []
    for _ in range(n // 2):
        v = rng.randint(0, 1023)
        a += [v, v ^ 1023]
elif kind == "flat":
    a = [top] * n
elif kind == "huge":
    a = arr(n, 0, top)
    x = top
elif kind == "far":
    a = arr(n, 0, top)
    S = 10**15
if S is None:
    S = sum(v ^ x for v in a)
print(len(a), max(0, S))
print(*a)
