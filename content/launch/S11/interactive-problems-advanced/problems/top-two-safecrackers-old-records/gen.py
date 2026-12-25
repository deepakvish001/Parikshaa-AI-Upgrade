import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
if kind == "zero":
    c = [0] * n
elif kind == "same":
    c = [min(30, rng.randint(1, 4))] * n
elif kind == "onebig":
    c = [0] * n
    c[rng.randrange(n)] = 30 if n > 20 else rng.randint(3, 12)
elif kind == "lastbig":
    c = [0] * n
    c[-1] = min(30, max(2, n.bit_length() + 1))
elif kind == "stairs":
    c = [min(30, i) for i in range(n)]
    rng.shuffle(c)
elif kind == "powers":
    c = [0] * n
    for i in range(n):
        c[i] = min(30, rng.choice([0, 0, 1, 1, 2, 3, 5, 8]))
elif kind == "large":
    c = [rng.randint(0, 8) for _ in range(n)]
elif kind == "two":
    c = [rng.choice([0, 4]) for _ in range(n)]
else:
    c = [rng.randint(0, 6) for _ in range(n)]
total = n + sum(c)
for i in range(n):
    if total > 100000:
        total -= c[i]
        c[i] = 0
if total < 2:
    c[0] = 1
print(n, rng.randint(0, 1))
print(*c)
