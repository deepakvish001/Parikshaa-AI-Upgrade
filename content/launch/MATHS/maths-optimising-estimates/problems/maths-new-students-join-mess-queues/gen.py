import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
if kind == "tiny":
    c = arr(n, 0, 6)
    a = [rng.randint(0, x) for x in c]
elif kind == "same":
    c = [rng.randint(3, 8)] * n
    a = [rng.randint(0, 2)] * n
elif kind == "capped":
    c = [rng.randint(0, 3) if rng.random() < 0.6 else rng.randint(8, 12) for _ in range(n)]
    a = [0] * n
elif kind == "large":
    c = arr(n, 0, 10**6)
    a = [rng.randint(0, x) for x in c]
elif kind == "empty":
    c = [10**6] * n
    a = [0] * n
else:
    c = [10**6 - rng.randint(0, 3) for _ in range(n)]
    a = [rng.randint(0, 5) for _ in range(n)]
room = sum(c) - sum(a)
if kind in ("large", "wide"):
    k = room - rng.randint(0, 1000)
elif kind == "empty":
    k = room - A[0] % 7
else:
    k = rng.choice([0, room, room + 1, rng.randint(0, room), rng.randint(0, room), rng.randint(0, room)])
print(n, k)
print(*a)
print(*c)
