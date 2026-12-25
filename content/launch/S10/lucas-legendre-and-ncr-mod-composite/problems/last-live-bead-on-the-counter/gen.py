import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, bmax, nmax, kind = A[1], A[2], A[3], A[4]
if kind == "small":
    b = rng.randint(2, bmax)
elif kind == "power":
    b = rng.choice([x for x in [4, 8, 9, 16, 25, 27, 32, 49, 64, 81, 121, 65536, 59049, 78125] if x <= bmax])
elif kind == "mix":
    b = rng.choice([x for x in [12, 18, 24, 36, 40, 60, 72, 100, 30030, 99792, 96000] if x <= bmax])
elif kind == "prime":
    b = rng.choice([x for x in [2, 3, 5, 7, 11, 13, 97, 99991] if x <= bmax])
else:
    b = bmax
print(b, t)
for _ in range(t):
    n = rng.randint(0, nmax) if nmax < 10**9 else rng.randint(nmax // 2, nmax)
    mode = rng.randrange(6)
    if mode == 0:
        k = rng.choice([0, n])
    elif mode == 1:
        k = rng.choice([min(1, n), max(0, n - 1)])
    elif mode == 2:
        n = min(nmax, max(2, b) ** rng.randint(1, 3))
        k = rng.randint(0, n)
    else:
        k = n // 2 if mode == 3 else rng.randint(0, n)
    print(n, k)
