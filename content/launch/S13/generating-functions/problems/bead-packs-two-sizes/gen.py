import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, n, hi, kind = A[1], A[2], A[3], A[4]
print(t)
for _ in range(t):
    m = rng.randint(1, n) if kind in ("small", "same", "shared") else n - rng.randint(0, 9)
    a, b = rng.randint(2, hi), rng.randint(2, hi)
    if kind == "same":
        b = a
    elif kind == "shared":
        g = rng.randint(2, 4)
        a, b = g * rng.randint(1, max(1, hi // g)), g * rng.randint(1, max(1, hi // g))
        m = max(1, m - m % g)
    elif kind == "even":
        a, b, m = 2 * rng.randint(1, 3), 2 * rng.randint(1, 3), n
    elif kind == "tiny":
        a, b = rng.choice([(2, 3), (3, 2), (2, 5), (3, 4), (2, 2)])
    elif kind == "far":
        a, b = 2, max(2, n - rng.randint(0, 50))
    elif kind == "two":
        m, a, b = n, 2, 2
    print(m, a, b)
