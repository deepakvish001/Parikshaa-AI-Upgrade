import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, hi, kind = A[1], A[2], A[3]
if kind == "random":
    a = arr(n, 1, hi)
elif kind == "ones":
    a = [1] * n
elif kind == "powers":
    a = []
    for _ in range(n):
        q = rng.choice([2, 3, 5])
        v = q ** rng.randint(0, 5)
        a.append(v if v <= hi else 1)
elif kind == "pairs":
    base = arr((n + 1) // 2, 1, hi)
    a = (base + base)[:n]
    rng.shuffle(a)
elif kind == "smooth":
    good = [v for v in [1, 2, 4, 6, 8, 9, 12, 16, 18, 24, 30, 36] if v <= hi]
    a = [rng.choice(good) for _ in range(n)]
elif kind == "primes":
    big = [999983, 999979, 999961, 999959, 999953]
    a = [rng.choice(big) for _ in range(n)]
elif kind == "last":
    a = [999983] * (n - 1) + [524288]
    if (n - 1) % 2 == 1:
        a[0] = 1
elif kind == "zero":
    a = [999983, 999983] * (n // 2) + [1] * (n % 2)
else:
    a = [rng.choice([524288, 531441, 720720, 786432, 995328, 1000000]) for _ in range(n)]
print(n)
print(*a)
