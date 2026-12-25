import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, q, kind = A[1], A[2], A[3]
hi = 3 if kind in ("small", "two") else 10**9
a = arr(n, 0, hi)
if kind == "equal":
    a = [5] * n
if kind == "up":
    a = sorted(rng.sample(range(1, 10**9), n))
if kind == "down":
    a = sorted(rng.sample(range(1, 10**9), n), reverse=True)
if kind == "two":
    a = [rng.choice((7, 8)) for _ in range(n)]
    hi = 8
print(n, q)
print(*a)
champ = rng.randint(1, n)
for i in range(q):
    p = rng.randint(1, n)
    if kind in ("ask", "up", "down", "equal", "champ"):
        if kind == "down":
            p = 1
        if kind == "up":
            p = n
        if kind == "equal":
            p = rng.choice((1, 1, p))
        if kind == "champ":
            p = champ
            if i == 0:
                print(1, p, 10**9)
                continue
        print(2, p, 0)
    elif rng.random() < 0.45 and i < q - 1:
        print(1, p, rng.randint(0, hi))
    else:
        print(2, p, 0)
