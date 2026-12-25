import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, T, kind = A[1], A[2], A[3], A[4]
print(n, q)
clock = sorted(rng.randint(0, T) for _ in range(q))
here = []
for i, t in enumerate(clock):
    a, b = sorted((rng.randint(1, n), rng.randint(1, n)))
    limit = {"thin": 2, "one": 1, "deep": q}.get(kind, 6)
    roll = rng.random()
    if i == q - 1 or roll < 0.25:
        if kind in ("wide", "base") and rng.random() < 0.7:
            a = b = rng.randint(1, n)
        print(3, t, a, b)
    elif here and (len(here) >= limit or roll < 0.45):
        j = rng.randrange(len(here))
        if kind == "base" and j == 0 and rng.random() < 0.9:
            j = len(here) - 1
        print(2, t, here.pop(j))
    else:
        if kind == "wide":
            a, b = rng.randint(1, max(1, n // 30)), rng.randint(n - n // 30, n)
        elif kind == "base" and not here:
            a, b = 1, n
        elif kind == "blocks":
            w = 1 << rng.randint(0, n.bit_length() - 1)
            a = rng.randint(0, (n - 1) // w) * w + 1
            b = min(n, a + w - 1)
        print(1, t, a, b)
        here.append(i + 1)
