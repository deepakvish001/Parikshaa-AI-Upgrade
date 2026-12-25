import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, q, kind = A[1], A[2], A[3]
top = 8 if n <= 100 else 10**6
if kind == "equal":
    a = [5] * n
elif kind == "down":
    a = sorted(arr(n, 1, top), reverse=True)
elif kind == "up":
    a = sorted(arr(n, 1, top))
elif kind == "two":
    a = arr(n, 1, 2)
elif kind == "far":
    a = sorted((rng.randint(2, 10**6) for _ in range(n)), reverse=True)
elif kind == "wall":
    a = arr(n, 1, 500000)
    a[-1] = 10**6
else:
    a = arr(n, 1, top)
print(n, q)
print(*a)
m = n
for i in range(q):
    if kind == "far":
        t = 2 if i % 500 == 499 else (4 if i % 17 == 0 else 1)
    elif kind == "wall":
        t = 4 if i % 15 == 0 else 1
    else:
        t = rng.choice([1, 1, 1, 2, 2, 3, 4])
    if i == q - 1:
        t = 1
    if t == 1:
        p = rng.randint(1, min(m, 3)) if kind in ("far", "wall", "down") else rng.randint(1, m)
        print(1, p)
    elif t == 2:
        l, r = rng.randint(1, m), rng.randint(1, m)
        if kind == "far":
            l, r = 1, m
        print(2, min(l, r), max(l, r))
    elif t == 3:
        p = rng.choice([0, m, rng.randint(0, m)])
        print(3, p, rng.randint(1, 2 if kind == "two" else top))
        m += 1
    else:
        print(4, rng.randint(1, m))
