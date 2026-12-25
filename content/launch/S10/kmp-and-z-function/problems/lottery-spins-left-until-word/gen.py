import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

k, m, n, kind = A[1], A[2], A[3], A[4]
ab = "abcdefghijklmnopqrstuvwxyz"[:k]
if kind == "same":
    w = "a" * m
    h = "a" * min(n, m - 1) or "-"
elif kind == "late":
    w = "a" * (m - 1) + ab[-1]
    h = "a" * n
elif kind == "period":
    u = "".join(rng.choice(ab[:2]) for _ in range(rng.randint(1, 4)))
    w = (u * m)[:m]
    h = (u * (n + 1))[:rng.randint(0, n)]
elif kind == "nested":
    s = "a"
    for c in ab[1:]:
        if len(s) >= m:
            break
        s = s + c + s
    w = (s * (m // len(s) + 1))[:m]
    h = w[:rng.randint(0, min(n, m - 1))]
else:
    w = "".join(rng.choice(ab) for _ in range(m))
    if kind == "done":
        cut = rng.randint(0, max(0, n - m))
        h = "".join(rng.choice(ab) for _ in range(cut)) + w + "".join(rng.choice(ab) for _ in range(rng.randint(0, 3)))
    elif kind == "prefix":
        h = "".join(w[:rng.randint(1, m)] for _ in range(rng.randint(1, 4)))[-n:] if n else ""
    else:
        h = "".join(rng.choice(ab) for _ in range(n))
print(k)
print(w)
print(h or "-")
