import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
low, high = 1, n
if kind == "random":
    m = arr(n, 1, max(2, n))
    low = rng.randint(1, min(3, n))
    high = rng.randint(low, n)
elif kind == "two":
    m = arr(n, 1, 2)
    high = rng.randint(1, n)
elif kind == "equal":
    m = [7] * n
    high = rng.randint(1, n)
elif kind == "down":
    m = [10**9 - i for i in range(n)]
    low = rng.randint(1, min(3, n))
    high = rng.randint(low, n)
elif kind == "up":
    m = [i + 1 for i in range(n)]
elif kind == "saw":
    m = []
    while len(m) < n:
        size = rng.randint(1, 6)
        base = rng.randint(1, 50)
        m += [base + 20] + [base + rng.randint(5, 15) for _ in range(size)] + [base]
    m = m[:n]
    low = rng.randint(1, min(2, n))
    high = rng.randint(max(low, n // 2), n)
elif kind == "longdown":
    m = [10**9 - i for i in range(n)]
    low = 1
elif kind == "half":
    m = [10**9 - i for i in range(n)]
    low = n // 2
elif kind == "noisy":
    m = [10**9 - 1000 * i + rng.randint(-2500, 2500) for i in range(n)]
    m = [min(10**9, max(1, x)) for x in m]
else:
    m = arr(n, 1, 10**9)
print(n, low, high)
print(*m)
