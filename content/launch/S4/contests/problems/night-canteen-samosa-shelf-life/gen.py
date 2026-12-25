import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
V = 10**7
s = rng.randint(1, max(1, n))
if kind == "random":
    d = arr(n, 0, 8)
elif kind == "zeros":
    d = [0] * n
elif kind == "one_day":
    s = 1
    d = arr(n, 0, 9)
elif kind == "forever":
    s = 100000
    d = arr(n, 0, 9)
elif kind == "two":
    s = 2
    d = arr(n, 0, 9)
elif kind == "spike":
    d = [0] * n
    d[rng.randrange(n)] = rng.randint(1, 30)
elif kind == "middle":
    d = [0] * n
    a = rng.randint(0, n - 1)
    for i in range(a, min(n, a + rng.randint(2, 4))):
        d[i] = rng.randint(5, 9)
    s = rng.randint(2, 3)
elif kind == "late":
    d = [0] * (n - n // 3) + arr(n // 3, 5, 9)
    s = rng.randint(2, 4)
elif kind == "falling":
    d = sorted(arr(n, 0, 9), reverse=True)
    s = rng.randint(2, 5)
elif kind == "large":
    d = arr(n, 0, V)
    s = rng.randint(2, 50)
elif kind == "large_long":
    d = arr(n, 0, V)
    s = n // 2
elif kind == "max_all":
    d = [V] * n
    s = 1
elif kind == "max_forever":
    d = [V] * n
    s = 100000
elif kind == "late_big":
    d = [0] * (n // 2) + [V] * (n - n // 2)
    s = n // 3
elif kind == "tail_spike":
    d = [0] * (n - 1) + [V]
    s = n
elif kind == "half_life":
    d = arr(n, V - 1000, V)
    s = n // 2
elif kind == "middle_big":
    d = [rng.randint(0, 100) for _ in range(n)]
    a = n // 2
    for i in range(a, a + 5000):
        d[i] = V - rng.randint(0, 100)
    s = 1000
print(n, s)
print(*d)
