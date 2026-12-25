import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, nmax, kind = A[1], A[2], A[3]
cases = []
budget = 10**5
for case in range(t):
    n = nmax if kind in ("big", "full", "max", "over", "half", "tiny_extra") else rng.randint(1, nmax)
    n = min(n, budget // t if t > 1 else budget)
    n = max(n, 1)
    m = rng.randint(0, n // 2)
    if kind == "full":
        n = max(2, n - n % 2)
        m = n // 2
    if kind in ("max", "over"):
        m = rng.choice([n // 2, n // 3, (n + 1) // 4, 1 if n > 1 else 0])
    if kind == "half":
        n = max(2, n - n % 2)
        m = n // 2
    low, high = m, max(m, m * (2 * n - 2 * m - 1))
    k = rng.randrange(low, high + 1, 2)
    if kind in ("small", "full"):
        if rng.random() < 0.15:
            k += 1
    if kind == "small" and rng.random() < 0.3:
        k = rng.choice([0, low, high, high + 2, low - 2, high - 2, m * m, m * m + 1])
    if kind == "max":
        k = high - 2 * rng.randrange(0, 3)
    if kind == "over":
        k = high + 2 * rng.randrange(1, 3)
    if kind == "half":
        k = low + 2 * rng.randrange(0, 4) + 2 * rng.choice([0, m * (m - 1) // 2])
    if kind == "tiny_extra":
        k = low + 2 * rng.randrange(0, 5)
    k = max(0, k)
    cases.append((n, m, k))
print(t)
for c in cases:
    print(*c)
