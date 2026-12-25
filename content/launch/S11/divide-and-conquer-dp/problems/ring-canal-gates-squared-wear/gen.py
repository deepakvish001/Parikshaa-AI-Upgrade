import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, k, kind = A[1], A[2], A[3]
if kind == "equal":
    c = [rng.randint(1, 1000)] * n
elif kind == "ones":
    c = [1] * n
elif kind == "two":
    c = [rng.choice((1, 1000 if n > 30 else 9)) for _ in range(n)]
elif kind == "small":
    c = arr(n, 1, 4)
elif kind == "spikes":
    c = [rng.randint(500, 1000) if rng.random() < 0.02 or (n <= 30 and rng.random() < 0.2) else rng.randint(1, 5) for _ in range(n)]
elif kind == "ramp":
    c = [1 + i * 999 // n for i in range(n)]
    s = rng.randrange(n)
    c = c[s:] + c[:s]
elif kind == "clumps":
    c = []
    while len(c) < n:
        c += [rng.randint(1, 1000 if n > 30 else 20)] * rng.randint(1, max(1, n // (2 * k)))
    c = c[:n]
elif kind == "big":
    c = arr(n, 990, 1000)
else:
    c = arr(n, 1, 1000 if n > 30 else 20)
print(n, k)
print(*c)
