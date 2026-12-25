import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, q, kind = A[1], A[2], A[3]
top = 20 if n <= 100 else 10**6
if kind == "equal":
    a = [7] * n
elif kind == "zeros":
    a = [0 if rng.random() < 0.7 else rng.randint(0, top) for _ in range(n)]
elif kind == "big":
    a = [10**6 if i % 2 == 0 else 0 for i in range(n)]
else:
    a = arr(n, 0, top)
print(n, q)
print(*a)


def pair():
    l, r = rng.randint(1, n), rng.randint(1, n)
    return min(l, r), max(l, r)


mix = {"moves": [1, 1, 1, 3], "turns": [2, 2, 3], "checks": [3, 3, 3, 1, 2]}.get(kind, [1, 2, 3])
for i in range(q):
    t = 3 if i == q - 1 else rng.choice(mix)
    l, r = pair()
    if kind == "big":
        t = 3 if i % 3 else 1
        if t == 3:
            l, r = 1, n - rng.randint(0, 1) * min(2, n - 1)
        else:
            l = 2 * rng.randint(0, n // 2 - 1) + 1
            r = l + 2 * rng.randint(1, (n - l + 1) // 2) - 1
    if kind == "full" and i % 20:
        t, l, r = 3, rng.randint(1, 5), n - rng.randint(0, 5)
    if kind == "full" and i % 20 == 0:
        t = rng.choice([1, 2])
    if i == q - 1:
        t = 3
        l, r = 1, n
    if t == 1:
        room = n - (r - l + 1)
        p = 2 * rng.randint(0, room // 2) if kind == "big" else rng.choice([0, room, rng.randint(0, room)])
        print(1, l, r, p)
    else:
        print(t, l, r)
