import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]


def ledger(n, total):
    w = [0] * n
    for _ in range(total):
        w[rng.randrange(n)] += 1
    return w


def apply(a, picks):
    n = len(a)
    return [a[i] + picks[i - 1] - 2 * picks[i] + picks[(i + 1) % n] for i in range(n)]


if kind in ("made", "any", "unequal"):
    n = rng.randint(3, 5)
    total = rng.randint(0, 4)
    a = ledger(n, total)
    b = ledger(n, total + (1 if kind == "unequal" else 0))
    if kind == "made":
        for _ in range(50):
            c = apply(a, [rng.randint(0, 2) for _ in range(n)])
            if min(c) >= 0:
                b = c
                break
else:
    n = 100000
    a = [0] * n
    b = [0] * n
    if kind == "rand":
        a = ledger(n, 100000)
        b = a[:]
        rng.shuffle(b)
        b[0] += 1
        b[0] -= 1
        s = sum(i * (b[i] - a[i]) for i in range(n)) % n
        j = next(i for i in range(n) if b[i] > 0 and (i - s) % n != i)
        b[j] -= 1
        b[(j - s) % n] += 1
    elif kind == "far":
        a[0] = 100000
        b[n // 2] = 100000
        if (n // 2 * 100000) % n:
            b = a[:]
    elif kind == "pairs":
        a[0] = 100000
        b[1] = b[n - 1] = 50000
    elif kind == "miss":
        a[0] = 100000
        b[1] = 100000
    elif kind == "unequal":
        a[0] = 100000
        b[0] = 99999
    elif kind == "split":
        a[n // 4] = a[3 * n // 4] = 50000
        b[0] = b[n // 2] = 50000
    else:
        a[n // 2] = 100000
        b[n // 2 - 25000] = b[n // 2 + 25000] = 50000
print(n)
print(*a)
print(*b)
