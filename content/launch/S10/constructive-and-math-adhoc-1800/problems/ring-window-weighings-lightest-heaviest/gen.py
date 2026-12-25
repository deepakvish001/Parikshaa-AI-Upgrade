import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, k, kind, big = A[1], A[2], A[3], A[4]


def emit(b):
    print(n, k)
    print(*b)


def sums(a):
    window = sum(a[i % n] for i in range(k))
    out = []
    for i in range(n):
        out.append(window)
        window += a[(i + k) % n] - a[i]
    return out


each = max(1, big // k)
if kind == "random":
    emit(sums([rng.randint(0, big) for _ in range(n)]))
elif kind == "flat":
    emit([big] * n)
elif kind == "zero":
    emit([0] * n)
elif kind == "noise":
    emit([rng.randint(0, big) for _ in range(n)])
elif kind == "bump":
    b = sums([rng.randint(0, big) for _ in range(n)])
    b[rng.randrange(n)] += rng.choice([1, 2])
    emit(b)
elif kind == "sparse":
    a = [0] * n
    for _ in range(max(1, n // 4)):
        a[rng.randrange(n)] = big
    emit(sums(a))
elif kind == "shift":
    a = [rng.randint(0, big) for _ in range(n)]
    b = sums(a)
    d = rng.randint(1, 3)
    emit([max(0, x - d) for x in b])
elif kind == "negative":
    # totals of a ring that has one negative crate
    a = [big] * n
    a[rng.randrange(n)] = -1
    emit([max(0, x) for x in sums(a)])
else:
    # one cycle high, the others empty
    g = n
    r = k
    while r:
        g, r = r, g % r
    emit(sums([big if i % g == 0 else 0 for i in range(n)]))
