import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


def perm(n):
    p = list(range(1, n + 1))
    rng.shuffle(p)
    return p


n, q, kind = A[1], A[2], A[3]
if kind == "random":
    badge = arr(n, 1, n)
elif kind == "few":
    badge = arr(n, 1, max(1, min(n, 5)))
elif kind == "perm":
    badge = perm(n)
elif kind == "sorted":
    badge = list(range(1, n + 1))
elif kind == "reversed":
    badge = list(range(n, 0, -1))
elif kind == "odds":
    odd = list(range(1, n + 1, 2))
    rng.shuffle(odd)
    even = list(range(2, n + 1, 2))
    rng.shuffle(even)
    badge = odd + even
elif kind == "twice":
    half = perm((n + 1) // 2)
    badge = (half + half[::-1])[:n]
elif kind == "outward":
    mid = (n + 1) // 2
    badge = sorted(range(1, n + 1), key=lambda v: (abs(v - mid), v))
elif kind == "clumps":
    badge = []
    while len(badge) < n:
        start = rng.randint(1, n)
        for v in range(start, min(n, start + rng.randint(1, 30)) + 1):
            badge.append(v)
    badge = badge[:n]


def ask():
    if kind in ("odds", "twice") or n > 1000 and rng.random() < 0.6:
        l = rng.randint(1, max(1, n // 5))
        r = rng.randint(max(l, n - n // 4), n)
    else:
        l, r = rng.randint(1, n), rng.randint(1, n)
    return min(l, r), max(l, r)


print(n, q)
print(*badge)
for _ in range(q):
    print(*ask())
