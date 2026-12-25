import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, q, kind = A[1], A[2], A[3]
top = 8 if n <= 100 else 10**6
if kind == "up":
    a = sorted(rng.sample(range(1, 10**6), n)) if n > 100 else sorted(arr(n, 1, top))
elif kind == "down":
    a = sorted(rng.sample(range(1, 10**6), n), reverse=True) if n > 100 else sorted(arr(n, 1, top), reverse=True)
elif kind == "equal":
    a = [4] * n
elif kind == "two":
    a = arr(n, 1, 2)
elif kind == "hill":
    half = sorted(arr(n // 2, 1, top))
    a = half + sorted(arr(n - n // 2, 1, top), reverse=True)
else:
    a = arr(n, 1, top)
print(n, q)
print(*a)
for i in range(q):
    t = rng.choice({"up": [3, 3, 3, 1, 2], "down": [3, 3, 1], "full": [3]}.get(kind, [1, 2, 3, 3]))
    if i == q - 1:
        t = 3
    l, r = rng.randint(1, n), rng.randint(1, n)
    l, r = min(l, r), max(l, r)
    if kind in ("up", "down") and t == 3:
        l, r = rng.randint(1, min(n, 4)), n - rng.randint(0, min(3, n - 1))
        l = min(l, r)
    if kind == "up" and t == 1:
        l, r = 1, n
        if rng.random() < 0.5:
            t = 3
    if t == 2:
        room = n - (r - l + 1)
        if kind in ("up", "down"):
            r = min(n, l + rng.randint(0, 2))
            room = n - (r - l + 1)
        print(2, l, r, rng.choice([0, room, rng.randint(0, room)]))
    else:
        print(t, l, r)
