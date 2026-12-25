import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, q, kind = A[1], A[2], A[3]
print(n, q)
if kind == "same":
    print(*[4] * n)
else:
    print(*arr(n, 1, 9 if n < 20 else 100000))
B = 10**18
for _ in range(q):
    if kind in ("far", "half"):
        s, d = 1, 1
        m = n
    else:
        d = 1 if kind == "plain" else rng.randint(1, max(1, n // 2))
        s = rng.randint(1, n)
        top = (n - s) // d + 1
        m = top if kind == "full" else rng.randint(1, top)
    if kind == "far":
        k = m * rng.randint(1, 10**12) + m - 1
    elif kind == "half":
        k = m * rng.randint(1, 10**12) + m // 2
    elif kind == "neg":
        k = -rng.randint(0, B)
    elif kind == "plain":
        k = rng.randint(-2 * n, 2 * n)
    else:
        k = rng.choice([rng.randint(-20, 20), rng.randint(-B, B), B, -B])
    print(s, d, m, k)
