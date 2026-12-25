import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, q, kind = A[1], A[2], A[3]
big = 10**9
if kind == "small":
    d = arr(n, 1, 6)
elif kind == "equal":
    d = [rng.choice([5, 5, 5, 6]) for _ in range(n)]
elif kind == "up":
    step = big // (n + 1)
    d = [(i + 1) * step for i in range(n)]
elif kind == "down":
    d = [big - i * 7 for i in range(n)]
elif kind == "zigzag":
    d = [max(1, i // 2 + rng.randint(-3, 3)) for i in range(n)]
elif kind == "bigup":
    d = [big - (n - i) * 3 for i in range(n)]
elif kind == "front":
    d = [rng.randint(1, big // 2) for _ in range(n)]
    d[0] = big
else:
    d = [rng.randint(1, big) for _ in range(n)]
print(n, q)
print(*d)
low, high = min(d), max(d)
for j in range(q):
    if j < q - 1 and rng.random() < 0.3:
        i = rng.randint(1, n)
        x = rng.choice(d)
        if kind == "rand":
            x = rng.randint(1, big)
        print(1, i, x, 0)
        continue
    if n > 100 and j % 2 == 0:
        l, r = rng.randint(1, n // 100), rng.randint(n - n // 100, n)
        h = rng.choice([0, 0, low])
    else:
        l = rng.randint(1, n)
        r = rng.randint(l, n if rng.random() < 0.7 else min(n, l + 5))
        h = rng.choice([0, rng.choice(d), max(0, rng.choice(d) - 1), rng.randint(0, high), high])
    if kind == "bigup":
        h = rng.randint(0, 3)
    print(2, l, r, h)
