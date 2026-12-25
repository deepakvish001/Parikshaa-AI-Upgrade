import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
def make(n, top, style):
    peak = {"inc": n - 1, "dec": 0}.get(style, rng.randint(0, n - 1))
    pool = rng.sample(range(top), n)
    pool.sort()
    big = pool.pop()
    left = sorted(rng.sample(pool, peak))
    used = set(left)
    right = sorted((v for v in pool if v not in used), reverse=True)
    return left + [big] + right
if kind in ("hill", "inc", "dec", "broken", "twin"):
    top = max(4 * n, 16) if n <= 100 else 1 << 29
    b = make(n, top, kind)
    x = rng.randint(0, 15 if n <= 100 else (1 << 29) - 1)
    a = [v ^ x for v in b]
    if kind == "broken" and n > 2:
        i = rng.randint(0, n - 2)
        a[i], a[i + 1] = a[i + 1], a[i]
    if kind == "twin" and n > 1:
        i = rng.randint(0, n - 2)
        a[i + 1] = a[i]
elif kind == "random":
    a = arr(n, 0, 15)
elif kind == "steps":
    a = [rng.randint(0, 31)]
    while len(a) < n:
        v = rng.randint(0, 31)
        if v != a[-1]:
            a.append(v)
elif kind == "longinc":
    a = [i * 7000 + 5 for i in range(n)]
    a = [v ^ 123456789 for v in a]
elif kind == "longdec":
    a = [(n - i) * 7000 for i in range(n)]
    a = [v ^ 387654321 for v in a]
elif kind == "lastbad":
    a = [i * 7000 for i in range(n)]
    a[-1] = a[-2]
elif kind == "clashend":
    a = [2 * i for i in range(n)]
    a[-3:] = [10**9, 10**9 - 1, 10**9]
elif kind == "high":
    a = [(1 << 29) - n // 2 + i for i in range(n)]
print(n)
print(*a)
