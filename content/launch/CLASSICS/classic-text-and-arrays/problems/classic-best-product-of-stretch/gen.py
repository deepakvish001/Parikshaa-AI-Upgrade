import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
def fit(a):
    p = 1
    for i, v in enumerate(a):
        if v == 0:
            p = 1
            continue
        if p * abs(v) > 10**18:
            a[i] = 1 if v > 0 else -1
        else:
            p *= abs(v)
    return a
if kind == "random":
    a = arr(n, -4, 4)
elif kind == "negative":
    a = arr(n, -5, -1)
elif kind == "zeros":
    a = [rng.choice([0, 0, -3, 2, -1]) for _ in range(n)]
elif kind == "signs":
    a = [rng.choice([-1, 1]) for _ in range(n)]
elif kind == "ones":
    a = [rng.choice([1, -1, 1, 1]) for _ in range(n)]
    for _ in range(min(n, 17)):
        a[rng.randrange(n)] = rng.choice([10, -10])
elif kind == "allzero":
    a = [0] * n
elif kind == "blocks":
    a = []
    while len(a) < n:
        a += arr(rng.randint(1, 30), -10, 10) + [0]
    a = a[:n]
else:
    a = [-1] * n
    for i in range(18):
        a[(i * (n // 18 + 1)) % n] = 10
print(n)
print(*fit(a))
