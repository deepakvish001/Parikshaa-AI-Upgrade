import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, q, kind = A[1], A[2], A[3]
top = 30 if n <= 100 else 10**6
if kind == "equal":
    a = [13 if n <= 100 else 999999] * n
elif kind == "drip":
    a = arr(n, top // 2, top)
elif kind == "two":
    a = [rng.choice([top // 2, top]) for _ in range(n)]
elif kind == "zeros":
    a = [0 if rng.random() < 0.5 else rng.randint(0, top) for _ in range(n)]
else:
    a = arr(n, 0, top)
print(n, q)
print(*a)
m = n
big = top
for i in range(q):
    t = rng.choice({"drip": [1, 1, 1, 3], "add": [1, 2, 2, 3], "ask": [3, 3, 1]}.get(kind, [1, 1, 2, 3, 3]))
    if i == q - 1:
        t = 3
    if t == 1:
        if kind == "drip":
            x = 1 if rng.random() < 0.98 else 2
        elif kind == "halves":
            x = big // 2 + rng.randint(0, 1) if big > 1 else 1
            big = max(x - 1, big - x, 1)
            if big < 8:
                big = top
        else:
            x = rng.choice([1, rng.randint(1, max(1, top // 20)), rng.randint(1, top), rng.randint(1, max(1, top // 3))])
        print(1, max(1, min(x, 10**6)))
    elif t == 2:
        print(2, rng.choice([0, top, rng.randint(0, top)]))
        m += 1
    else:
        k = m if kind == "drip" else rng.choice([1, m, rng.randint(1, m)])
        print(3, k)
