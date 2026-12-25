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


n, kind = A[1], A[2]
if kind == "tiny":
    k = rng.randint(1, 6)
    w = arr(n, 1, 15)
    s = arr(n, 1, 3)
elif kind == "zero":
    k = rng.randint(2, 5)
    w = [k * rng.randint(1, 4) for _ in range(n)]
    s = arr(n, 1, 4)
elif kind == "onesender":
    k = rng.randint(1, 4)
    w = arr(n, 1, 9)
    s = [7] * n
elif kind == "distinct":
    k = rng.randint(1, 8)
    w = arr(n, 1, 30)
    s = perm(n)
elif kind == "kbig":
    k = 10**6
    w = [rng.choice([5 * 10**5, 10**6, 1, 999999]) for _ in range(n)]
    s = arr(n, 1, 3)
elif kind == "random":
    k = rng.randint(1, 10**6)
    base = [rng.randint(1, max(1, k - 1)) for _ in range(50)]
    w = []
    for _ in range(n):
        b = rng.choice(base)
        w.append(b if rng.random() < 0.5 or k - b < 1 else k - b)
    w = [min(max(x, 1), 10**6) for x in w]
    s = arr(n, 1, 1000)
elif kind == "overflow":
    k = 1
    w = arr(n, 1, 10**6)
    s = arr(n, 1, 1000)
elif kind in ("flood", "flood7"):  # kills: every pair; small numbers keep the file small
    k = 1 if kind == "flood" else 7
    w = arr(n, 1, 9)
    s = arr(n, 1, 9)
elif kind == "halves":
    k = 2
    w = arr(n, 1, 10**6)
    s = arr(n, 1, 2)
else:
    k = 999983
    w = [rng.randint(1, 10**6) for _ in range(n)]
    s = arr(n, 1, 1000)
print(n, k)
print(*w)
print(*s)
