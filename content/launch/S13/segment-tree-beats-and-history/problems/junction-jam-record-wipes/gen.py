import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, q, V, kind = A[1], A[2], A[3], A[4]
# the pattern has length k; about every third small test repeats it
k = min(n, 5000)
if k <= 100 and A[0] % 3 == 0:
    k = (n + 1) // 2
print(n, k, q)
print(*arr(k, -V, V))


def span():
    if kind == "wide":
        a, b = rng.randint(1, max(1, n // 50)), rng.randint(n - n // 50, n)
    elif kind == "blocks":
        w = 1 << rng.randint(0, n.bit_length() - 1)
        a = rng.randint(0, (n - 1) // w) * w + 1
        b = min(n, a + w - 1)
    elif kind == "points":
        a = b = rng.randint(1, n)
    else:
        a, b = rng.randint(1, n), rng.randint(1, n)
    return min(a, b), max(a, b)


for i in range(q):
    l, r = span()
    roll = rng.random()
    if i == q - 1 or roll < 0.3:
        if kind in ("blocks", "wide") and rng.random() < 0.6:
            l = r = rng.randint(1, n)
        print(3, l, r)
    elif roll < (0.65 if kind == "wipes" else 0.45):
        print(2, l, r)
    elif kind == "waves":
        print(1, l, r, V if i % 2 else -V)
    elif kind == "sink":
        print(1, l, r, -rng.randint(0, V))
    elif kind == "climb":
        print(1, 1, n, V)
    else:
        print(1, l, r, rng.randint(-V, V))
